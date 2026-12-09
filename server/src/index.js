require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const app = express();
connectDB().catch(() => {});
const allowedOrigins = process.env.CLIENT_URL
  ? [process.env.CLIENT_URL]
  : ['https://palhotel3.vercel.app', 'http://localhost:5173'];
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  credentials: true,
}));
app.use(express.json());
app.use(morgan('dev'));
app.get('/api/health', (req,res)=>{
  const dbStates = { 0:'disconnected', 1:'connected', 2:'connecting', 3:'disconnecting' };
  res.json({
    status:'ok',
    hotel:'Hotel Management System API',
    db: dbStates[mongoose.connection.readyState] || 'unknown',
    mongoUriSet: !!process.env.MONGO_URI,
    jwtSecretSet: !!process.env.JWT_SECRET,
  });
});
// Wait for a live DB connection before any DB-backed route runs, retrying
// on each request — a cold serverless instance whose first connect attempt
// failed no longer serves 10s buffering timeouts for its whole lifetime.
app.use('/api', async (req, res, next) => {
  if (req.path === '/health') return next();
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(503).json({ message: 'Database is reconnecting, please try again in a moment' });
  }
});
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/public', require('./routes/publicRoutes'));
app.use('/api/room-types', require('./routes/roomTypeRoutes'));
app.use('/api/rooms', require('./routes/roomRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/guests', require('./routes/guestRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));
app.use('/api/enquiries', require('./routes/enquiryRoutes'));
app.use('/api/settings', require('./routes/settingRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.use((req,res)=>res.status(404).json({ message:'Route not found' }));
app.use((err,req,res,next)=>{ console.error(err); res.status(500).json({ message: err.message || 'Server error' }); });
const PORT = process.env.PORT || 5000;
// Only listen when run directly (local / normal server). On Vercel the exported
// app is used as a serverless function, so app.listen must not run there.
if (require.main === module) {
  app.listen(PORT, ()=>console.log(`Server running on port ${PORT}`));
}
module.exports = app;
