const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    icon: {
      type: String,
      default: 'Trophy',
    },
    xpReward: {
      type: Number,
      default: 150,
    },
    coinReward: {
      type: Number,
      default: 50,
    },
    requirementType: {
      type: String,
      enum: ['quiz_count', 'perfect_score', 'streak_days', 'puzzle_count', 'total_xp'],
      required: true,
    },
    requirementValue: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

achievementSchema.index({ code: 1 });

module.exports = mongoose.model('Achievement', achievementSchema);
