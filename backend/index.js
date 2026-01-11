require('dotenv').config();
const express = require('express');
const cors = require('cors');
const jobRoutes = require('./routes/jobs');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', jobRoutes);

// Simple health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Job Scheduler Backend is alive' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
  console.log('API base: http://localhost:5000/api');
  console.log('Health check: http://localhost:5000/health');
});