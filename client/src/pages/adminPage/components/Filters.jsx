import React, { useState, useEffect } from 'react';
import { Search, Filter, X } from 'lucide-react';
import axios from 'axios';

const API_BASE = "http://localhost:5001/api";

const Filters = ({ onFilterChange, token }) => {
  const [search, setSearch] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('');
  const [service, setService] = useState('');
  const [doctor, setDoctor] = useState('');

  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    // Fetch filter options
    const fetchOptions = async () => {
      try {
        const [servRes, docRes] = await Promise.all([
          axios.get(`${API_BASE}/services`, { headers: { Authorization: `Bearer ${token}` } }),
          axios.get(`${API_BASE}/doctors`, { headers: { Authorization: `Bearer ${token}` } })
        ]);
        setServices(servRes.data.services || []);
        setDoctors(docRes.data.doctors || []);
      } catch (error) {
        console.error("Failed to fetch filter options", error);
      }
    };
    if (token) fetchOptions();
  }, [token]);

  // Debounce search
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onFilterChange({ search, date, status, service, doctor });
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [search, date, status, service, doctor]);

  const clearFilters = () => {
    setSearch('');
    setDate('');
    setStatus('');
    setService('');
    setDoctor('');
  };

  const hasActiveFilters = search || date || status || service || doctor;

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6">
      <div className="flex flex-col md:flex-row gap-4 items-center">
        
        <div className="relative flex-1 w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search name or email..."
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          <input
            type="date"
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <select
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 bg-white"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <select
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 bg-white"
            value={service}
            onChange={(e) => setService(e.target.value)}
          >
            <option value="">All Services</option>
            {services.map(s => (
              <option key={s.id} value={s.name}>{s.name}</option>
            ))}
          </select>

          <select
            className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary-500 bg-white"
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
          >
            <option value="">All Doctors</option>
            {doctors.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg border border-transparent hover:border-slate-200 transition-colors"
              title="Clear Filters"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Filters;
