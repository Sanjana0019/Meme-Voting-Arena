const express = require('express');
const { getUserProfile, getUserMemes } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Routes
router.get('/:id', getUserProfile);
router.get('/:id/memes', getUserMemes);

module.exports = router;