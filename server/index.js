const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const { connectDB } = require('./config/db');
const socketUtils = require('./utils/socket');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Connect Database (with automatic fallback)
connectDB();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health Check Route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    hospital: 'Srikanth Dental Hospital API',
    time: new Date()
  });
});

// API Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/doctors', require('./routes/doctorRoutes'));
app.use('/api/services', require('./routes/serviceRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/success-stories', require('./routes/successStoryRoutes'));
app.use('/api/blogs', require('./routes/blogRoutes'));
app.use('/api/gallery', require('./routes/galleryRoutes'));
app.use('/api/settings', require('./routes/settingRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));

// 404 Route
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('API Error:', err.stack);
  res.status(500).json({ success: false, message: err.message || 'Internal Server Error' });
});

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.io
socketUtils.init(server);

// Start Server
server.listen(PORT, () => {
  console.log(`🚀 Srikanth Dental Hospital Backend Server running on http://localhost:${PORT}`);
});
