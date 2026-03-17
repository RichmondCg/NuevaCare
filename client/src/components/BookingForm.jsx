import React, { useState, useEffect } from 'react';
import { X, Loader2, CheckCircle2 } from 'lucide-react';
import axios from 'axios';

const API_BASE = 'http://localhost:5001/api';

const BookingForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    sex: '',
    email: '',
    concern: '',
    appointment_date: '',
    appointment_time: '',
    services: [],
    doctor_id: ''
  });

  const [availableServices, setAvailableServices] = useState([]);
  const [availableDoctors, setAvailableDoctors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch available services and doctors
    const fetchOptions = async () => {
      try {
        const [servRes, docRes] = await Promise.all([
          axios.get(`${API_BASE}/services`),
          axios.get(`${API_BASE}/doctors`)
        ]);
        setAvailableServices(servRes.data.services || []);
        setAvailableDoctors(docRes.data.doctors || []);
      } catch (err) {
        console.error('Failed to fetch filter options', err);
      }
    };
    fetchOptions();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleServiceChange = (serviceName) => {
    setFormData(prev => {
      const current = prev.services;
      if (current.includes(serviceName)) {
        return { ...prev, services: current.filter(s => s !== serviceName) };
      } else {
        return { ...prev, services: [...current, serviceName] };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await axios.post(`${API_BASE}/appointments/manual`, formData);
      setIsSuccess(true);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to book appointment. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 text-center animate-scale-in">
        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Appointment Confirmed!</h2>
        <p className="text-slate-600 mb-6">We've sent a confirmation email with all the details.</p>
        <button
          onClick={onClose}
          className="bg-primary-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-primary-700 transition-colors"
        >
          Close
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto animate-slide-up relative">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Book Appointment</h2>
        <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-lg text-slate-500">
          <X className="w-6 h-6" />
        </button>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-xl text-sm font-medium border border-red-200">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
            <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-primary-500 focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
            <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-primary-500 focus:outline-none" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Age</label>
            <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-primary-500 focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Sex</label>
            <select name="sex" value={formData.sex} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-primary-500 focus:outline-none bg-white">
              <option value="">Select...</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Date *</label>
            <input required type="date" name="appointment_date" value={formData.appointment_date} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-primary-500 focus:outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Time *</label>
            <input required type="time" name="appointment_time" value={formData.appointment_time} onChange={handleChange} step="1800" min="09:00" max="17:00" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-primary-500 focus:outline-none" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Doctor (Optional)</label>
          <select 
            name="doctor_id" 
            value={formData.doctor_id} 
            onChange={handleChange} 
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-primary-500 focus:outline-none bg-white mb-2"
          >
            <option value="">Any Available Doctor</option>
            {availableDoctors.map(doc => (
              <option key={doc.id} value={doc.id}>{doc.name} - {doc.specialization}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Services</label>
          <div className="grid grid-cols-2 gap-2">
            {availableServices.map(service => (
              <label key={service.id} className="flex items-center gap-2 text-sm text-slate-700 bg-slate-50 p-2 rounded border border-slate-200 cursor-pointer hover:bg-slate-100">
                <input 
                  type="checkbox" 
                  checked={formData.services.includes(service.name)}
                  onChange={() => handleServiceChange(service.name)}
                  className="rounded text-primary-600 focus:ring-primary-500"
                />
                {service.name}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Concern / Symptoms</label>
          <textarea name="concern" value={formData.concern} onChange={handleChange} rows="3" className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-primary-500 focus:outline-none resize-none"></textarea>
        </div>

        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition-colors flex justify-center items-center shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
          {isLoading ? 'Booking...' : 'Confirm Appointment'}
        </button>
      </form>
    </div>
  );
};

export default BookingForm;
