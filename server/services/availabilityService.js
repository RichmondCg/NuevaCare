const supabase = require('../config/supabase');

const CLINIC_START = 9; // 9 AM
const CLINIC_END = 17; // 5 PM
const SLOT_DURATION = 30; // minutes

// Check if a specific slot is available optionally for a specific doctor
const isSlotAvailable = async (date, time, doctorId = null) => {
  // We assume time is in HH:MM format
  // Also we want to handle time with seconds like HH:MM:ss if the DB sends that, but Supabase selects it as string.
  
  // Format the time to "HH:MM" for consistency if it comes as "HH:MM:SS"
  let formattedTime = time;
  if (time.length > 5) {
    formattedTime = time.substring(0, 5);
  }

  let query = supabase
    .from('appointments')
    .select('appointment_time')
    .eq('appointment_date', date)
    .neq('status', 'cancelled'); // Assuming 'cancelled' status frees up the slot

  if (doctorId) {
    query = query.eq('doctor_id', doctorId);
  }

  const { data, error } = await query;

  if (error) throw error;
  
  const isBooked = data.some(app => app.appointment_time.startsWith(formattedTime));
  return !isBooked;
};

// Get all available slots for a given date optionally for a specific doctor
const getAvailableSlots = async (date, doctorId = null) => {
  let query = supabase
    .from('appointments')
    .select('appointment_time')
    .eq('appointment_date', date)
    .neq('status', 'cancelled');

  if (doctorId) {
    query = query.eq('doctor_id', doctorId);
  }

  const { data, error } = await query;

  if (error) throw error;
  
  const bookedTimes = data.map(app => app.appointment_time.substring(0, 5));

  const available = [];
  for (let h = CLINIC_START; h < CLINIC_END; h++) {
    for (let m = 0; m < 60; m += SLOT_DURATION) {
      const timeStr = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
      if (!bookedTimes.includes(timeStr)) {
        available.push(timeStr);
      }
    }
  }
  return available;
};

// Optional: Validate if time format is valid clinic hours
const isValidClinicTime = (time) => {
  if (!time) return false;
  const parts = time.split(':');
  if (parts.length < 2) return false;
  const h = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10);
  
  if (h < CLINIC_START || h >= CLINIC_END) return false;
  if (m % SLOT_DURATION !== 0) return false;
  return true;
};

module.exports = {
  isSlotAvailable,
  getAvailableSlots,
  isValidClinicTime
};
