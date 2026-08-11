const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    quiz: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quiz',
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
    },
    text: {
      type: String,
      required: [true, 'Please provide question text'],
    },
    type: {
      type: String,
      enum: ['multiple_choice', 'kbc', 'mental_ability', 'drag_drop', 'crossword'],
      default: 'multiple_choice',
    },
    options: [
      {
        id: String,
        text: { type: String, required: true },
      },
    ],
    correctAnswerIndex: {
      type: Number,
      required: [true, 'Please specify index of correct answer (0-3)'],
    },
    explanation: {
      type: String,
      default: 'Read the question carefully to understand the core concept.',
    },
    hint: {
      type: String,
      default: 'Think about key definitions.',
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium',
    },
  },
  {
    timestamps: true,
  }
);

questionSchema.index({ quiz: 1, type: 1 });

module.exports = mongoose.model('Question', questionSchema);
