require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { connectDB, isMongoConnected } = require('./data/db');
const authRoutes = require('./routes/authRoutes');
const resumeRoutes = require('./routes/resumeRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/resumes', resumeRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    database: isMongoConnected ? 'MongoDB Connected' : 'Local Persistence Active (Ready for Mongo URI)',
    version: '1.0.0'
  });
});

// Root welcome
app.get('/', (req, res) => {
  res.json({
    message: '🚀 AI Resume Synthesizer API Server Running',
    documentation: {
      auth: ['POST /api/auth/register', 'POST /api/auth/login', 'GET /api/auth/me'],
      resumes: ['POST /api/resumes/upload', 'POST /api/resumes/analyze-text', 'GET /api/resumes/user', 'GET /api/resumes/:id', 'DELETE /api/resumes/:id']
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

// Start Server immediately and connect DB in background
const server = app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`🚀 ResumeAI Backend running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`===============================================`);
});

connectDB().catch(err => {
  console.log('DB init notice:', err.message);
});

