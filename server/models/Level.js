const mongoose = require('mongoose');

const levelSchema = new mongoose.Schema(
  {
    levelNumber: {
      type: Number,
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
    },
    requiredXp: {
      type: Number,
      required: true,
    },
    badgeIcon: {
      type: String,
      default: 'Shield',
    },
    coinReward: {
      type: Number,
      default: 50,
    },
  },
  {
    timestamps: true,
  }
);

levelSchema.index({ levelNumber: 1 });

module.exports = mongoose.model('Level', levelSchema);
