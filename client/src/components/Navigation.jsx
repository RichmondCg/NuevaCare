import React from "react";
import { Activity } from "lucide-react";
function Navigation() {
  return (
    <nav className="fixed w-full z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#hero">
          <div className="flex items-center gap-2 cursor-pointer">
            <Activity className="text-primary-600 h-8 w-8" />
            <span className="font-bold text-xl tracking-tight text-slate-900">
              NuevaCare Clinic
            </span>
          </div>
        </a>
        <div className="hidden md:flex gap-8 font-medium text-sm text-slate-600">
          <a href="#about" className="hover:text-primary-600 transition-colors">
            About Us
          </a>
          <a
            href="#services"
            className="hover:text-primary-600 transition-colors"
          >
            Services
          </a>
          <a
            href="#specialists"
            className="hover:text-primary-600 transition-colors"
          >
            Specialists
          </a>
        </div>
        <button
          onClick={() => document.getElementById("ai-chat-trigger")?.click()}
          className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-full font-medium text-sm transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          Book Appointment
        </button>
      </div>
    </nav>
  );
}

export default Navigation;
