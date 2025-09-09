const mongoose = require('mongoose');

const MemeSchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required'],
      trim: true,
    },
    caption: {
      type: String,
      required: [true, 'Caption is required'],
      trim: true,
      maxlength: [200, 'Caption cannot be more than 200 characters'],
    },
    votes: {
      type: Number,
      default: 0,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    uploadDate: {
      type: Date,
      default: Date.now,
    },
    // Store users who have voted on this meme
    voters: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        voteType: {
          type: String,
          enum: ['up', 'down'],
        },
      },
    ],
  },
  { timestamps: true }
);

// Virtual for author's username
MemeSchema.virtual('authorName', {
  ref: 'User',
  localField: 'author',
  foreignField: '_id',
  justOne: true,
  options: { select: 'username' },
});

// Set toJSON option to include virtuals
MemeSchema.set('toJSON', { virtuals: true });
MemeSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Meme', MemeSchema);