import React from "react";
import { Activity } from "lucide-react";
function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 text-center">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center">
        <Activity className="text-primary-500 h-10 w-10 mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">NuevaCare Clinic</h2>
        <p className="mb-8 max-w-md">
          Setting the standard for modern, intelligent healthcare in your
          community.
        </p>
        <div className="text-sm">
          © {new Date().getFullYear()} NuevaCare Clinic. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
