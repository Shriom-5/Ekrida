const mongoose = require('mongoose');

const dailyChallengeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    taskType: {
      type: String,
      enum: ['complete_quiz', 'kbc_play', 'mental_ability', 'memory_game', 'crossword'],
      required: true,
    },
    targetCount: {
      type: Number,
      default: 1,
    },
    xpReward: {
      type: Number,
      default: 100,
    },
    coinReward: {
      type: Number,
      default: 30,
    },
    date: {
      type: String, // YYYY-MM-DD
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

dailyChallengeSchema.index({ date: -1 });

module.exports = mongoose.model('DailyChallenge', dailyChallengeSchema);
