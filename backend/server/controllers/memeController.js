const Meme = require('../models/Meme');
const User = require('../models/User');

// @desc    Get all memes
// @route   GET /api/memes
// @access  Public
exports.getMemes = async (req, res) => {
  try {
    const memes = await Meme.find()
      .sort({ createdAt: -1 })
      .populate('author', 'username');

    res.status(200).json({
      success: true,
      count: memes.length,
      data: memes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get single meme
// @route   GET /api/memes/:id
// @access  Public
exports.getMeme = async (req, res) => {
  try {
    const meme = await Meme.findById(req.params.id).populate('author', 'username');

    if (!meme) {
      return res.status(404).json({
        success: false,
        message: 'Meme not found',
      });
    }

    res.status(200).json({
      success: true,
      data: meme,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Create a meme
// @route   POST /api/memes
// @access  Private
exports.createMeme = async (req, res) => {
  try {
    const { imageUrl, caption } = req.body;

    // Create meme
    const meme = await Meme.create({
      imageUrl,
      caption,
      author: req.user._id,
      uploadDate: new Date().toISOString(),
    });

    // Update user's memesUploaded count
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { memesUploaded: 1 },
    });

    // Populate author info
    await meme.populate('author', 'username');

    res.status(201).json({
      success: true,
      data: meme,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Vote on a meme
// @route   PUT /api/memes/:id/vote
// @access  Private
exports.voteMeme = async (req, res) => {
  try {
    const { voteType } = req.body;

    if (!['up', 'down'].includes(voteType)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid vote type',
      });
    }

    const meme = await Meme.findById(req.params.id);

    if (!meme) {
      return res.status(404).json({
        success: false,
        message: 'Meme not found',
      });
    }

    // Check if user has already voted
    const existingVote = meme.voters.find(
      (voter) => voter.user.toString() === req.user._id.toString()
    );

    if (existingVote) {
      // If vote type is the same, remove the vote (toggle)
      if (existingVote.voteType === voteType) {
        // Remove vote
        meme.voters = meme.voters.filter(
          (voter) => voter.user.toString() !== req.user._id.toString()
        );

        // Update vote count
        meme.votes += voteType === 'up' ? -1 : 1;
      } else {
        // Change vote type
        existingVote.voteType = voteType;

        // Update vote count (2 points difference)
        meme.votes += voteType === 'up' ? 2 : -2;
      }
    } else {
      // Add new vote
      meme.voters.push({
        user: req.user._id,
        voteType,
      });

      // Update vote count
      meme.votes += voteType === 'up' ? 1 : -1;

      // Update user's totalVotes count
      await User.findByIdAndUpdate(req.user._id, {
        $inc: { totalVotes: 1 },
      });
    }

    await meme.save();

    // Populate author info
    await meme.populate('author', 'username');

    res.status(200).json({
      success: true,
      data: meme,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Delete a meme
// @route   DELETE /api/memes/:id
// @access  Private/Admin
exports.deleteMeme = async (req, res) => {
  try {
    const meme = await Meme.findById(req.params.id);

    if (!meme) {
      return res.status(404).json({
        success: false,
        message: 'Meme not found',
      });
    }

    // Check if user is admin or meme author
    if (req.user.isAdmin || meme.author.toString() === req.user._id.toString()) {
      await meme.deleteOne();

      // Update user's memesUploaded count if it's the author
      if (meme.author.toString() === req.user._id.toString()) {
        await User.findByIdAndUpdate(req.user._id, {
          $inc: { memesUploaded: -1 },
        });
      }

      res.status(200).json({
        success: true,
        message: 'Meme deleted',
      });
    } else {
      res.status(403).json({
        success: false,
        message: 'Not authorized to delete this meme',
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get top memes (leaderboard)
// @route   GET /api/memes/leaderboard
// @access  Public
exports.getLeaderboard = async (req, res) => {
  try {
    const limit = req.query.limit || 5;
    
    const memes = await Meme.find()
      .sort({ votes: -1 })
      .limit(parseInt(limit))
      .populate('author', 'username');

    res.status(200).json({
      success: true,
      count: memes.length,
      data: memes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};