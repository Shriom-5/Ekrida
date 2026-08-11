const mongoose = require('mongoose');

const dailyFactSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      default: 'Science & Tech',
    },
    icon: {
      type: String,
      default: 'Sparkles',
    },
    date: {
      type: String, // YYYY-MM-DD
      required: true,
    },
    likesCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

dailyFactSchema.index({ date: -1 });

module.exports = mongoose.model('DailyFact', dailyFactSchema);
