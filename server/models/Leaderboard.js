const mongoose = require('mongoose');

const leaderboardSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    period: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'overall'],
      default: 'overall',
    },
    xpGained: {
      type: Number,
      required: true,
      default: 0,
    },
    rank: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
);

leaderboardSchema.index({ period: 1, xpGained: -1 });

module.exports = mongoose.model('Leaderboard', leaderboardSchema);
