const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const aiService = require('../services/aiService');
const emailService = require('../services/emailService');
const availabilityService = require('../services/availabilityService');

// POST /api/appointments/chat
// Handles the AI chat flow
router.post('/chat', async (req, res, next) => {
  try {
    const { messages } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required' });
    }

    // Fetch available services and doctors to provide to the AI
    let availableServices = [];
    let availableDoctors = [];
    let doctorsData = [];
    try {
      const [servicesRes, doctorsRes] = await Promise.all([
        supabase.from('services').select('name'),
        supabase.from('doctors').select('id, name')
      ]);
      
      if (servicesRes.data) availableServices = servicesRes.data.map(s => s.name);
      if (doctorsRes.data) {
        doctorsData = doctorsRes.data;
        availableDoctors = doctorsData.map(d => d.name);
      }
    } catch (err) {
      console.error("Failed to fetch services/doctors for AI prompt:", err);
    }

    const aiResponse = await aiService.processChat(messages, availableServices, availableDoctors);

    // If AI marks the conversation as complete, we should save the appointment
    if (aiResponse.is_complete) {
      const { name, age, sex, email, services, doctor_name, concern, appointment_date, appointment_time } = aiResponse.extracted_data;
      
      // Basic validation to ensure required fields aren't truly null before DB insertion
      if (name && email && appointment_date && appointment_time) {
        
        // Map doctor_name to doctor_id
        let resolvedDoctorId = null;
        if (doctor_name && doctor_name.toLowerCase() !== "any doctor") {
           const matchedDoc = doctorsData.find(d => d.name.toLowerCase() === doctor_name.toLowerCase());
           if (matchedDoc) resolvedDoctorId = matchedDoc.id;
        }

        // --- REAL-TIME AVAILABILITY CHECK ---
        const isAvailable = await availabilityService.isSlotAvailable(appointment_date, appointment_time, resolvedDoctorId);
        if (!isAvailable) {
          const availableSlots = await availabilityService.getAvailableSlots(appointment_date, resolvedDoctorId);
          
          aiResponse.is_complete = false;
          aiResponse.extracted_data.appointment_time = null;
          
          if (availableSlots.length > 0) {
            // Suggest alternatives
            const docText = resolvedDoctorId ? ` for ${doctor_name}` : '';
            aiResponse.message = `I'm sorry, but the slot at ${appointment_time}${docText} is already taken. Available slots for ${appointment_date} are: ${availableSlots.slice(0, 5).join(', ')}${availableSlots.length > 5 ? ' (and more)' : ''}. Which one works best for you?`;
          } else {
            // No slots left that day
            aiResponse.extracted_data.appointment_date = null;
            const docText = resolvedDoctorId ? ` with ${doctor_name}` : '';
            aiResponse.message = `I'm sorry, but there are no more available slots for ${appointment_date}${docText}. Could you please suggest another date or a different doctor?`;
          }
          
          return res.json(aiResponse);
        }
        
        if (!availabilityService.isValidClinicTime(appointment_time)) {
           aiResponse.is_complete = false;
           aiResponse.extracted_data.appointment_time = null;
           aiResponse.message = `Our clinic hours are from 9:00 AM to 5:00 PM, with 30-minute intervals. Please choose a valid time slot.`;
           return res.json(aiResponse);
        }
        
        // Slot is available, proceed to save
        const { data, error } = await supabase
          .from('appointments')
          .insert([
            { 
              name, 
              age: parseInt(age) || null, 
              sex, 
              email, 
              services: services || [], 
              doctor_id: resolvedDoctorId,
              concern, 
              appointment_date, 
              appointment_time 
            }
          ])
          .select();

        if (error) throw error;

        // Send confirmation email asynchronously
        emailService.sendAppointmentConfirmation(email, name, appointment_date, appointment_time).catch(console.error);
        
        // Append successful booking info to the response
        aiResponse.booking_id = data[0].id;
      } else {
        // Fallback: Model said complete but missed fields
        aiResponse.is_complete = false;
        aiResponse.message = "I seem to have missed some details. Could you please provide your " + 
          (!name ? "name" : !email ? "email" : "date and time") + "?";
      }
    }

    res.json(aiResponse);
  } catch (error) {
    next(error);
  }
});

// POST /api/appointments/manual
// Handles manual fallback form
router.post('/manual', async (req, res, next) => {
  try {
    const { name, age, sex, email, services, doctor_id, concern, appointment_date, appointment_time } = req.body;
    
    if (!name || !email || !appointment_date || !appointment_time) {
      return res.status(400).json({ error: 'Missing required fields (name, email, date, time)' });
    }

    // Availability Check
    const parsedDoctorId = (doctor_id && doctor_id.trim() !== '') ? doctor_id : null;
    const isAvailable = await availabilityService.isSlotAvailable(appointment_date, appointment_time, parsedDoctorId);
    if (!isAvailable) {
      return res.status(409).json({ error: 'Time slot is already booked for this selection. Please select another time or doctor.' });
    }

    if (!availabilityService.isValidClinicTime(appointment_time)) {
      return res.status(400).json({ error: 'Invalid clinic time. Please select a valid 30-minute interval between 9:00 AM and 5:00 PM.' });
    }

    const { data, error } = await supabase
      .from('appointments')
      .insert([
        { 
          name, 
          age: parseInt(age) || null, 
          sex, 
          email, 
          services: services || [], 
          doctor_id: parsedDoctorId,
          concern, 
          appointment_date, 
          appointment_time 
        }
      ])
      .select();

    if (error) throw error;

    // Send confirmation email asynchronously
    emailService.sendAppointmentConfirmation(email, name, appointment_date, appointment_time).catch(console.error);

    res.json({ message: 'Appointment booked successfully', appointment: data[0] });
  } catch (error) {
    next(error);
  }
});

// GET /api/appointments
// Fetch appointments (Admin)
router.get('/', async (req, res, next) => {
  try {
    const { search, date, status, service, doctor } = req.query;

    let query = supabase.from('appointments').select('*, doctors(name, specialization)');

    if (search) {
      query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%`);
    }
    if (date) {
      query = query.eq('appointment_date', date);
    }
    if (status) {
      query = query.eq('status', status);
    }
    if (service) {
      query = query.contains('services', [service]);
    }
    if (doctor) {
      query = query.eq('doctor_id', doctor);
    }

    const { data, error } = await query.order('appointment_date', { ascending: false });

    if (error) throw error;
    res.json({ appointments: data });
  } catch (error) {
    next(error);
  }
});

// PATCH /api/appointments/:id
// Update status
router.patch('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const { data, error } = await supabase
      .from('appointments')
      .update({ status })
      .eq('id', id)
      .select();

    if (error) throw error;

    if (status === 'completed' && data[0]?.email) {
      emailService.sendAppointmentCompleted(data[0].email, data[0].name).catch(console.error);
    }

    res.json({ appointment: data[0] });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
