const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db'); // Isko sirf EK baar yahan rakhein

// 1. Env config sabse pehle load karein taaki MONGO_URI mil sake
dotenv.config();

// 2. Ab Database connect karein (Ab isko saari env files mil chuki hain)
connectDB();

const app = express();

// 3. Global Middlewares
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173/' })); 
app.use(express.json()); 

// 4. Test Home Route
app.get('/', (req, res) => {
  res.send('Aureus Estate Backend is Live and Running smoothly! 🚀');
});

// 5. Saare Routes Yahan Mount (Register) Karein
app.use('/api/properties', require('./routes/propertyRoutes'));
app.use('/api/inquiries', require('./routes/inquiryRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));

// 6. Server Start karein
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server port ${PORT} par chalu ho gaya hai...`);
});