const supabase = require('../config/supabase');

const getDashboardStats = async () => {
  // Aggregate queries
  // In a real production app with massive data, this might be handled via SQL views.
  
  // 1. Total appointments count
  let { count: totalAppointments, error: totalErr } = await supabase
    .from('appointments')
    .select('*', { count: 'exact', head: true });
    
  if (totalErr) throw totalErr;

  // 2. Completed vs Pending
  let { count: completedAppointments, error: compErr } = await supabase
    .from('appointments')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'completed');
  if (compErr) throw compErr;

  let { count: pendingAppointments, error: pendErr } = await supabase
    .from('appointments')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'pending');
  if (pendErr) throw pendErr;

  // 3. Most booked services (approximate by pulling all and reducing, since RPC might not be set up)
  const { data: appsWithServices, error: servErr } = await supabase
    .from('appointments')
    .select('services');
  if (servErr) throw servErr;

  const serviceCounts = {};
  appsWithServices.forEach((app) => {
    if (Array.isArray(app.services)) {
      app.services.forEach(svc => {
        serviceCounts[svc] = (serviceCounts[svc] || 0) + 1;
      });
    }
  });

  const topServices = Object.entries(serviceCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }));

  // 4. Peak booking hours
  const { data: appTimes, error: timeErr } = await supabase
    .from('appointments')
    .select('appointment_time');
  if (timeErr) throw timeErr;

  const hourCounts = {};
  appTimes.forEach(app => {
    if (app.appointment_time) {
       const hour = app.appointment_time.substring(0, 2);
       hourCounts[hour] = (hourCounts[hour] || 0) + 1;
    }
  });

  const peakHours = Object.entries(hourCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([hour, count]) => ({ hour: `${hour}:00`, count }));

  return {
    totalAppointments,
    completedAppointments,
    pendingAppointments,
    topServices,
    peakHours
  };
};

module.exports = {
  getDashboardStats
};
