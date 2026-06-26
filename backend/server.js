const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { createClient } = require('@supabase/supabase-js');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Important for Twilio webhooks

// Basic Health Check Route
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Smart Civic API is running' });
});

// Route imports will go here
app.use('/api/complaints', require('./routes/complaints'));
app.use('/api/workers', require('./routes/workers'));
app.use('/api/analytics', require('./routes/analytics'));
app.use('/api/tickets', require('./routes/tickets'));
app.use('/webhook', require('./routes/webhooks'));

// Start Cron Jobs
const { startCronJobs } = require('./cron/slaChecker');
startCronJobs();

// Start Server
app.listen(PORT, () => {
    console.log(`Backend Server running on port ${PORT}`);
});
