import React, { useState, useEffect } from "react";
import Login from "../../components/Login";
import Sidebar from "./components/Sidebar";
import Filters from "./components/Filters";
import DoctorsList from "./components/DoctorsList";
import ServicesList from "./components/ServicesList";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  Users,
  Mail,
  X,
  ChevronLeft,
  ChevronRight,
  LayoutList,
  CalendarDays,
} from "lucide-react";
import axiosKit from "../../services/axiosKit";
import {
  format,
  addMonths,
  subMonths,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  startOfMonth,
  endOfMonth,
  isSameMonth,
  isSameDay,
  parseISO,
} from "date-fns";

const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState(
    localStorage.getItem("clinic_admin_token") || null,
  );

  // Login State
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Dashboard State
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  // New States
  const [filters, setFilters] = useState({});
  const [stats, setStats] = useState(null);
  const [aiEnabled, setAiEnabled] = useState(true);
  const [activeTab, setActiveTab] = useState("appointments");
  const [viewMode, setViewMode] = useState("calendar");

  useEffect(() => {
    if (token) {
      setIsAuthenticated(true);
      fetchAppointments();
    }
  }, [token]);

  const fetchAppointments = async () => {
    try {
      setIsLoading(true);
      const res = await axiosKit.get("/appointments", {
        params: filters,
      });
      if (res) {
        setAppointments(res.appointments || []);
      }
    } catch (error) {
      if (error.response?.status === 401) handleLogout();
      console.error("Failed to fetch appointments:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await axiosKit.get("/analytics");
      if (res) {
        setStats(res);
      }
    } catch (error) {
      console.error("Failed to fetch stats", error);
    }
  };

  const fetchSettings = async () => {
    try {
      const res = await axiosKit.get("/settings/ai_enabled");
      if (res?.setting) {
        setAiEnabled(res.setting.value !== "false");
      }
    } catch (error) {
      console.error("Failed to fetch settings", error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchAppointments();
      fetchStats();
      fetchSettings();
    }
  }, [filters, token]);

  const handleToggleAI = async () => {
    try {
      const newValue = !aiEnabled;
      setAiEnabled(newValue);
      await axiosKit.patch("/settings/ai_enabled", {
        value: newValue.toString(),
      });
    } catch (error) {
      console.error("Failed to toggle AI", error);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await axiosKit.post("/auth/login", {
        username,
        password,
      });
      if (res && res.token) {
        localStorage.setItem("clinic_admin_token", res.token);
        setToken(res.token);
      } else {
        setLoginError("Invalid credentials");
      }
    } catch (error) {
      setLoginError("Invalid credentials");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("clinic_admin_token");
    setToken(null);
    setAppointments([]);
    setIsAuthenticated(false);
  };

  const handleCompleteStatus = async (id) => {
    try {
      await axiosKit.patch(`/appointments/${id}`, { status: "completed" });
      setSelectedAppointment((prev) => ({ ...prev, status: "completed" }));
      fetchAppointments(); // Refresh the list
    } catch (error) {
      console.error("Failed to update status", error);
      alert("Failed to update appointment status");
    }
  };

  // Login View
  if (!isAuthenticated) {
    return (
      <Login
        loginError={loginError}
        handleLogin={handleLogin}
        username={username}
        password={password}
        setUsername={setUsername}
        setPassword={setPassword}
      />
    );
  }

  // Dashboard Stats
  const completedCount = stats
    ? stats.completedAppointments
    : appointments.filter((a) => a.status === "completed").length;
  const pendingCount = stats
    ? stats.pendingAppointments
    : appointments.filter((a) => a.status === "pending").length;
  const totalCount = stats ? stats.totalAppointments : appointments.length;

  // Calendar Logic
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

  const getDayAppointments = (day) => {
    return appointments.filter((app) =>
      isSameDay(parseISO(app.appointment_date), day),
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      {/* Sidebar */}
      <Sidebar
        handleLogout={handleLogout}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header bar */}
        <header className="bg-white border-b border-slate-200 px-8 py-5 flex justify-between items-center shrink-0">
          <h1 className="text-2xl font-bold text-slate-900">
            {activeTab === "appointments" && "Appointment Calendar"}
            {activeTab === "doctors" && "Doctors Management"}
            {activeTab === "services" && "Services Management"}
            {activeTab === "analytics" && "Analytics Overview"}
          </h1>
          <div className="flex items-center gap-3 text-sm font-medium text-slate-600 bg-slate-100 px-4 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-green-500"></span> System
            Online
          </div>
        </header>

        <div className="flex-1 overflow-auto p-8 flex flex-col lg:flex-row gap-8">
          {/* Main Content Area */}
          <div className="flex-1 flex flex-col min-w-0">
            {activeTab === "appointments" ? (
              <>
                {/* Filters */}
                <Filters onFilterChange={setFilters} token={token} />

                {/* View Toggle */}
                <div className="flex justify-end mb-4">
                  <div className="flex items-center bg-slate-200/60 p-1.5 rounded-xl">
                    <button
                      onClick={() => setViewMode("calendar")}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${viewMode === "calendar" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                    >
                      <CalendarDays className="w-4 h-4" /> Calendar
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${viewMode === "list" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                    >
                      <LayoutList className="w-4 h-4" /> List
                    </button>
                  </div>
                </div>

                {/* View Content */}
                {viewMode === "calendar" ? (
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col h-full">
                    {/* Calendar Header */}
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-xl font-bold text-slate-800">
                        {format(currentDate, "MMMM yyyy")}
                      </h2>
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            setCurrentDate(subMonths(currentDate, 1))
                          }
                          className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => setCurrentDate(new Date())}
                          className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 font-medium text-sm"
                        >
                          Today
                        </button>
                        <button
                          onClick={() =>
                            setCurrentDate(addMonths(currentDate, 1))
                          }
                          className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Days Grid */}
                    <div className="grid grid-cols-7 gap-px bg-slate-200 rounded-xl overflow-hidden border border-slate-200 flex-1">
                      {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                        (day) => (
                          <div
                            key={day}
                            className="bg-slate-50 py-3 text-center text-sm font-semibold text-slate-500 uppercase tracking-wider"
                          >
                            {day}
                          </div>
                        ),
                      )}

                      {calendarDays.map((day, i) => {
                        const dayApps = getDayAppointments(day);
                        const isCurrentMonth = isSameMonth(day, currentDate);
                        const isToday = isSameDay(day, new Date());

                        return (
                          <div
                            key={i}
                            className={`min-h-[100px] bg-white p-2 relative group hover:bg-slate-50 transition-colors ${!isCurrentMonth ? "opacity-40" : ""}`}
                          >
                            <div
                              className={`text-right text-sm font-medium mb-1 ${isToday ? "text-primary-600 font-bold" : "text-slate-500"}`}
                            >
                              {format(day, "d")}
                            </div>
                            <div className="space-y-1">
                              {dayApps.map((app) => (
                                <div
                                  key={app.id}
                                  onClick={() => setSelectedAppointment(app)}
                                  className={`text-xs p-1.5 rounded cursor-pointer truncate font-medium border-l-2 ${
                                    app.status === "completed"
                                      ? "bg-green-50 text-green-700 border-green-500 hover:bg-green-100"
                                      : "bg-primary-50 text-primary-700 border-primary-500 hover:bg-primary-100"
                                  }`}
                                >
                                  {app.appointment_time.slice(0, 5)} -{" "}
                                  {app.name}
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 overflow-y-auto space-y-4 max-h-[calc(100vh-14rem)]">
                    {appointments.length === 0 ? (
                      <div className="text-center text-slate-500 py-12 flex flex-col items-center">
                        <CalendarDays className="w-12 h-12 mb-4 text-slate-300" />
                        <p className="text-lg font-medium">
                          No appointments found.
                        </p>
                        <p className="text-sm">
                          Try adjusting your filters or date range.
                        </p>
                      </div>
                    ) : (
                      appointments.map((app) => (
                        <div
                          key={app.id}
                          onClick={() => setSelectedAppointment(app)}
                          className="flex flex-col md:flex-row md:items-center justify-between p-5 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-slate-100 hover:border-slate-200 transition-all cursor-pointer shadow-sm group"
                        >
                          <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 mt-1">
                              <div
                                className={`w-3 h-3 rounded-full ${app.status === "completed" ? "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" : "bg-primary-500 shadow-[0_0_10px_rgba(14,165,233,0.5)]"}`}
                              ></div>
                            </div>
                            <div>
                              <h4 className="text-lg font-bold text-slate-900 group-hover:text-primary-600 transition-colors">
                                {app.name}
                              </h4>
                              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2 text-sm text-slate-600">
                                <span className="flex items-center gap-1.5 font-medium">
                                  <CalendarDays className="w-4 h-4 text-slate-400" />{" "}
                                  {format(
                                    parseISO(app.appointment_date),
                                    "MMM d, yyyy",
                                  )}
                                </span>
                                <span className="flex items-center gap-1.5 font-medium">
                                  <Clock className="w-4 h-4 text-slate-400" />{" "}
                                  {app.appointment_time.slice(0, 5)}
                                </span>
                                <span className="flex items-center gap-1.5 truncate max-w-[200px]">
                                  <Mail className="w-4 h-4 text-slate-400" />{" "}
                                  {app.email}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="mt-4 md:mt-0 flex flex-col md:items-end gap-3 pl-7 md:pl-0">
                            <div
                              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider w-max ${app.status === "completed" ? "bg-green-100 text-green-700" : "bg-primary-100 text-primary-700"}`}
                            >
                              {app.status}
                            </div>
                            {app.services && app.services.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 max-w-[250px] justify-start md:justify-end">
                                {app.services.map((srv, idx) => (
                                  <span
                                    key={idx}
                                    className="bg-slate-200 text-slate-700 text-[10px] uppercase font-bold px-2 py-0.5 rounded-md"
                                  >
                                    {srv}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </>
            ) : activeTab === "doctors" ? (
              <DoctorsList token={token} />
            ) : activeTab === "services" ? (
              <ServicesList token={token} />
            ) : (
              <AnalyticsDashboard stats={stats} appointments={appointments} />
            )}
          </div>

          {/* Sidebar Panel (Stats) */}
          <div className="w-full lg:w-80 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
                Overview Stats
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                      <Users className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-slate-700">Total</span>
                  </div>
                  <span className="text-xl font-bold">{totalCount}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-primary-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-100 text-primary-600 flex items-center justify-center">
                      <Clock className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-slate-700">Pending</span>
                  </div>
                  <span className="text-xl font-bold">{pendingCount}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-slate-700">
                      Completed
                    </span>
                  </div>
                  <span className="text-xl font-bold">{completedCount}</span>
                </div>
              </div>

              {stats && stats.topServices && (
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-4">
                    Top Services
                  </h4>
                  <div className="space-y-3">
                    {stats.topServices.map((srv, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between"
                      >
                        <span className="text-sm text-slate-600 font-medium">
                          {srv.name}
                        </span>
                        <span className="text-sm font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-md">
                          {srv.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div
              className={`rounded-2xl shadow-xl text-white p-6 relative overflow-hidden transition-colors ${aiEnabled ? "bg-gradient-to-br from-slate-900 to-slate-800" : "bg-slate-700"}`}
            >
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
              <div className="flex justify-between items-start relative z-10 mb-2">
                <h3 className="text-lg font-bold">AI Booking Assistant</h3>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={aiEnabled}
                    onChange={handleToggleAI}
                  />
                  <div className="w-11 h-6 bg-slate-500 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                </label>
              </div>
              <p className="text-sm text-slate-300 relative z-10">
                {aiEnabled
                  ? "System is actively handling incoming patients 24/7."
                  : "AI assistant is currently disabled. Manual booking is active."}
              </p>
              <div
                className={`mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full ${aiEnabled ? "text-primary-200" : "text-slate-300"}`}
              >
                {aiEnabled ? (
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                ) : (
                  <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                )}
                {aiEnabled ? "Active" : "Disabled"}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Appointment Details Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-slide-up">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-lg text-slate-900">
                Appointment Details
              </h3>
              <button
                onClick={() => setSelectedAppointment(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-2xl font-bold text-slate-900">
                    {selectedAppointment.name}
                  </h4>
                  <div className="flex items-center gap-2 mt-1 text-slate-500">
                    <Mail className="w-4 h-4" /> {selectedAppointment.email}
                  </div>
                </div>
                <div
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                    selectedAppointment.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-primary-100 text-primary-700"
                  }`}
                >
                  {selectedAppointment.status}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl">
                  <div className="text-sm font-medium text-slate-500 mb-1">
                    Date
                  </div>
                  <div className="font-semibold">
                    {format(
                      parseISO(selectedAppointment.appointment_date),
                      "MMMM d, yyyy",
                    )}
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <div className="text-sm font-medium text-slate-500 mb-1">
                    Time
                  </div>
                  <div className="font-semibold">
                    {selectedAppointment.appointment_time.slice(0, 5)}
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <div className="text-sm font-medium text-slate-500 mb-1">
                    Age
                  </div>
                  <div className="font-semibold">
                    {selectedAppointment.age || "N/A"}
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <div className="text-sm font-medium text-slate-500 mb-1">
                    Sex
                  </div>
                  <div className="font-semibold">
                    {selectedAppointment.sex || "N/A"}
                  </div>
                </div>
              </div>

              <div>
                <div className="text-sm font-medium text-slate-500 mb-2">
                  Concern / Symptoms
                </div>
                <div className="bg-slate-50 p-4 rounded-xl text-slate-700 leading-relaxed border border-slate-100">
                  {selectedAppointment.concern ||
                    "No specific concern mentioned."}
                </div>
              </div>
            </div>
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => setSelectedAppointment(null)}
                className="px-5 py-2.5 rounded-xl font-medium text-slate-600 hover:bg-slate-200 transition-colors"
              >
                Close
              </button>
              {selectedAppointment.status === "pending" && (
                <button
                  onClick={() => handleCompleteStatus(selectedAppointment.id)}
                  className="px-5 py-2.5 rounded-xl font-medium bg-primary-600 hover:bg-primary-700 text-white transition-colors flex items-center gap-2 shadow-sm"
                >
                  <CheckCircle2 className="w-5 h-5" /> Mark as Completed
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
