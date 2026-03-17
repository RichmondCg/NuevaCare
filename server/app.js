const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const appointmentRoutes = require('./routes/appointmentRoutes');
const authRoutes = require('./routes/authRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const settingRoutes = require('./routes/settingRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Routes

// Add basic debug middleware
app.use((req, res, next) => {
  console.log(`[HTTP Request] ${req.method} ${req.url}`);
  if (req.method === 'POST' || req.method === 'PATCH') {
    console.log(`[Payload Data]:`, JSON.stringify(req.body, null, 2));
  }
  next();
});

// Public auth route
app.use('/api/auth', authRoutes);

// Appointments
app.use('/api/appointments', appointmentRoutes);

// Admin Routes (Services, Doctors, Settings, Analytics)
app.use('/api/services', serviceRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/settings', settingRoutes);
app.use('/api/analytics', analyticsRoutes);

// Generic Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Clinic Backend is running' });
});

// Generic Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

const PORT = process.env.PORT || 5000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
