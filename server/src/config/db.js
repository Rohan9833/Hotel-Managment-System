const mongoose = require('mongoose');
const connectDB = async () => {
  try {
    const conn = await mongoose.connect("mongodb+srv://<db_username>:nBhfKPQvPMDeNeNg@hotelmanagmentsystem.nl42e9z.mongodb.net/"||process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};
module.exports = connectDB;
