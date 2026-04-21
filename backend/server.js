require('dotenv').config();
const express    = require('express');
const mongoose   = require('mongoose');
const cors       = require('cors');

const authRoutes        = require('./routes/auth');
const progressRoutes    = require('./routes/progress');
const suggestionRoutes  = require('./routes/suggestions');

const app = express();

// Middleware
// Allow requests from the frontend (set FRONTEND_URL in Vercel env vars)
const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:5173',
  'http://localhost:3000',
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin, or if '*' is in allowedOrigins, or if exact origin matches
    if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS blocked: ${origin}`));
    }
  },
  credentials: true,
}));
app.use(express.json());

// Routes
app.use('/api/auth',        authRoutes);
app.use('/api/progress',    progressRoutes);
app.use('/api/suggestions', suggestionRoutes);

// Root route for Vercel testing
app.get('/', (req, res) => {
  res.send('MASTER NODE.JS Backend is Running! 🚀');
});

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    // Only listen if not running as a Vercel serverless function
    if (process.env.NODE_ENV !== 'production') {
      app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
      });
    }
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });

// Export app for Vercel serverless function
module.exports = app;
