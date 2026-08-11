const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide category name'],
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide category description'],
    },
    icon: {
      type: String,
      default: 'Brain',
    },
    color: {
      type: String,
      default: '#8B5CF6',
    },
    quizCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

categorySchema.index({ slug: 1 });

module.exports = mongoose.model('Category', categorySchema);
