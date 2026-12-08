const mongoose = require('mongoose');
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    // Do NOT process.exit here: on Vercel a failed DB connection would kill the
    // whole function (FUNCTION_INVOCATION_FAILED) even for /api/health.
    // Log it and let the app keep running; DB routes will return their own errors.
    console.error('MongoDB connection error:', err.message);
  }
};
module.exports = connectDB;
