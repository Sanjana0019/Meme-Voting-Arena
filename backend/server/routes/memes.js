const express = require('express');
const {
  getMemes,
  getMeme,
  createMeme,
  voteMeme,
  deleteMeme,
  getLeaderboard,
} = require('../controllers/memeController');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// Routes
router.get('/', getMemes);
router.get('/leaderboard', getLeaderboard);
router.get('/:id', getMeme);
router.post('/', protect, createMeme);
router.put('/:id/vote', protect, voteMeme);
router.delete('/:id', protect, deleteMeme);

module.exports = router;