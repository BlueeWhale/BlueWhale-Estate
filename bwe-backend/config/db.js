const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connect ho gaya: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database Connection Error: ${error.message}`);
    process.exit(1);
  }
};

// ⚠️ SABSE IMPORTANT: Yeh line check karo, yahan 'module.exports' hona chahiye, 'exports' nahi!
module.exports = connectDB;