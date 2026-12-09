const mongoose = require('mongoose');
// Give queued queries more room while a connection is being established,
// so a slow connect does not surface as a 10s "buffering timed out" error.
mongoose.set('bufferTimeoutMS', 30000);
let connectPromise = null;
// Cached, retryable connection: every caller shares one in-flight attempt,
// and a failed attempt clears the cache so the next request tries again
// (instead of the instance staying disconnected forever, which is what
// caused the intermittent 10s buffering timeouts on Vercel).
const connectDB = () => {
  if (mongoose.connection.readyState === 1) return Promise.resolve(mongoose.connection);
  if (connectPromise) return connectPromise;
  connectPromise = mongoose
    .connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 })
    .then((conn) => {
      console.log(`MongoDB connected: ${conn.connection.host}`);
      return conn;
    })
    .catch((err) => {
      connectPromise = null;
      // Do NOT process.exit: on Vercel that would kill the whole function.
      console.error('MongoDB connection error:', err.message);
      throw err;
    });
  return connectPromise;
};
module.exports = connectDB;
