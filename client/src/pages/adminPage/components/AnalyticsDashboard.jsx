import React from "react";
import { Users, CalendarCheck, Clock, TrendingUp } from "lucide-react";

const AnalyticsDashboard = ({ stats, appointments }) => {
  const completedCount = stats
    ? stats.completedAppointments
    : appointments.filter((a) => a.status === "completed").length;
  const pendingCount = stats
    ? stats.pendingAppointments
    : appointments.filter((a) => a.status === "pending").length;
  const totalCount = stats ? stats.totalAppointments : appointments.length;

  return (
    <div className="flex-1 bg-slate-50 overflow-auto p-4 md:p-8 flex flex-col min-w-0">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Analytics Overview
        </h2>
        <p className="text-slate-500 text-sm mt-1">
          Key metrics and performance of NuevaCare Clinic.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">
              Total Appointments
            </p>
            <h3 className="text-3xl font-bold text-slate-900">{totalCount}</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Completed</p>
            <h3 className="text-3xl font-bold text-slate-900">
              {completedCount}
            </h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
            <CalendarCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">Pending</p>
            <h3 className="text-3xl font-bold text-slate-900">
              {pendingCount}
            </h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Services Panel */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
            <TrendingUp className="w-5 h-5 text-primary-500" />
            <h3 className="text-lg font-bold text-slate-800">
              Most Requested Services
            </h3>
          </div>

          {stats?.topServices?.length > 0 ? (
            <div className="space-y-4">
              {stats.topServices.map((srv, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-sm">
                      #{idx + 1}
                    </div>
                    <span className="font-medium text-slate-700">
                      {srv.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                      <div
                        className="h-full bg-primary-500 rounded-full transition-all duration-1000"
                        style={{ width: `${(srv.count / totalCount) * 100}%` }}
                      />
                    </div>
                    <span className="font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-lg">
                      {srv.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500">
              No service data available yet.
            </div>
          )}
        </div>

        {/* Peak Hours Panel */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-100">
            <Clock className="w-5 h-5 text-primary-500" />
            <h3 className="text-lg font-bold text-slate-800">
              Peak Booking Hours
            </h3>
          </div>

          {stats?.peakHours?.length > 0 ? (
            <div className="space-y-4">
              {stats.peakHours.map((hourData, idx) => {
                // Convert military hour string (e.g. "09") to readable time (e.g. "9:00 AM")
                const hr = parseInt(hourData.hour);
                const ampm = hr >= 12 ? "PM" : "AM";
                const readableHr = hr % 12 || 12;
                const timeLabel = `${readableHr}:00 ${ampm}`;

                // Calculate width percentage relative to the highest count
                const maxCount = Math.max(
                  ...stats.peakHours.map((h) => parseInt(h.count)),
                );
                const pct = (parseInt(hourData.count) / maxCount) * 100;

                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-slate-600">
                        {timeLabel}
                      </span>
                      <span className="font-bold text-slate-900">
                        {hourData.count} bookings
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary-400 rounded-full transition-all duration-1000"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500">
              No peak hour data available yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
