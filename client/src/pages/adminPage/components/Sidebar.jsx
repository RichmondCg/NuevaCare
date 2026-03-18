import React from "react";
import {
  Activity,
  Calendar as CalendarIcon,
  LogOut,
  Users,
  BarChart3,
} from "lucide-react";

function Sidebar({ handleLogout, activeTab, setActiveTab }) {
  const tabs = [
    {
      id: "appointments",
      label: "Appointments",
      icon: <CalendarIcon className="w-5 h-5" />,
    },
    { id: "doctors", label: "Doctors", icon: <Users className="w-5 h-5" /> },
    {
      id: "services",
      label: "Services",
      icon: <Activity className="w-5 h-5" />,
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: <BarChart3 className="w-5 h-5" />,
    },
  ];

  return (
    <aside className="w-full md:w-64 bg-slate-900 text-white shrink-0 flex flex-col">
      <div className="p-6 flex items-center gap-3 border-b border-white/10">
        <Activity className="w-8 h-8 text-primary-400" />
        <span className="font-bold text-xl">NuevaCare</span>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${activeTab === tab.id ? "bg-primary-600 text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 text-slate-300 hover:text-white px-4 py-3 w-full transition-colors"
        >
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
