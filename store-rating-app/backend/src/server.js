const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Store Rating API with Vite frontend is running!' });
});

// Basic auth endpoints (add your full implementation)
app.post('/api/auth/login', (req, res) => {
  res.json({ message: 'Login endpoint - implement full authentication' });
});

app.post('/api/auth/register', (req, res) => {
  res.json({ message: 'Register endpoint - implement full registration' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
  console.log(`⚡ Using Vite for fast frontend development`);
});