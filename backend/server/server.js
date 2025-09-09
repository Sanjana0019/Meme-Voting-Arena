const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Set NODE_ENV for development without DB if needed
// process.env.NODE_ENV = 'development-no-db';

// Connect to MongoDB
connectDB();

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import routes
const authRoutes = require('./routes/auth');
const memeRoutes = require('./routes/memes');
const userRoutes = require('./routes/users');

// Root route
app.get('/', (req, res) => {
  res.send('Meme Voting Arena API is running');
});

// Mock data for development without DB
const mockMemes = [
  { id: '1', imageUrl: 'https://via.placeholder.com/300', caption: 'Test meme 1', votes: 10, author: { username: 'testuser' } },
  { id: '2', imageUrl: 'https://via.placeholder.com/300', caption: 'Test meme 2', votes: 5, author: { username: 'testuser' } }
];

// Mock routes for development
app.get('/api/memes', (req, res) => {
  if (process.env.NODE_ENV === 'development-no-db') {
    return res.json({ success: true, count: mockMemes.length, data: mockMemes });
  }
});

app.get('/api/memes/leaderboard', (req, res) => {
  if (process.env.NODE_ENV === 'development-no-db') {
    return res.json({ success: true, count: mockMemes.length, data: mockMemes });
  }
});

// Use routes - only if database is connected
if (process.env.NODE_ENV !== 'development-no-db') {
  app.use('/api/auth', authRoutes);
  app.use('/api/memes', memeRoutes);
  app.use('/api/users', userRoutes);
}

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});