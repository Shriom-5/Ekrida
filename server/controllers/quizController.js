const Quiz = require('../models/Quiz');
const Category = require('../models/Category');
const QuizAttempt = require('../models/QuizAttempt');
const Question = require('../models/Question');
const User = require('../models/User');
const xpService = require('../services/xpService');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

// @desc    Get All Quizzes with Filter, Search, Pagination
// @route   GET /api/quizzes
// @access  Public
exports.getQuizzes = catchAsync(async (req, res, next) => {
  const { category, difficulty, search, page = 1, limit = 9 } = req.query;

  const query = { isActive: true };

  if (category) {
    query.category = category;
  }
  if (difficulty) {
    query.difficulty = difficulty;
  }
  if (search) {
    query.title = { $regex: search, $options: 'i' };
  }

  const total = await Quiz.countDocuments(query);
  const quizzes = await Quiz.find(query)
    .populate('category', 'name icon color slug')
    .select('-questions')
    .sort('-createdAt')
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  const categories = await Category.find({});

  res.status(200).json({
    status: 'success',
    results: quizzes.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: parseInt(page),
    data: {
      quizzes,
      categories,
    },
  });
});

// @desc    Get Single Quiz with Questions
// @route   GET /api/quizzes/:id
// @access  Private
exports.getQuizById = catchAsync(async (req, res, next) => {
  const quiz = await Quiz.findById(req.params.id)
    .populate('category', 'name icon color')
    .populate('questions');

  if (!quiz) {
    return next(new AppError('Quiz not found', 404));
  }

  res.status(200).json({
    status: 'success',
    data: { quiz },
  });
});

// @desc    Start Quiz Session
// @route   POST /api/quizzes/start
// @access  Private
exports.startQuiz = catchAsync(async (req, res, next) => {
  const { quizId } = req.body;
  const quiz = await Quiz.findById(quizId).populate('questions');

  if (!quiz) {
    return next(new AppError('Quiz not found', 404));
  }

  // Increment plays count
  quiz.playsCount += 1;
  await quiz.save({ validateBeforeSave: false });

  // Return questions without disclosing correctAnswerIndex directly for security
  const sanitizedQuestions = quiz.questions.map((q) => ({
    _id: q._id,
    text: q.text,
    options: q.options,
    type: q.type,
    hint: q.hint,
  }));

  res.status(200).json({
    status: 'success',
    data: {
      quizId: quiz._id,
      title: quiz.title,
      timeLimit: quiz.timeLimit,
      xpReward: quiz.xpReward,
      coinReward: quiz.coinReward,
      questions: sanitizedQuestions,
    },
  });
});

// @desc    Submit Quiz Attempt & Calculate Score
// @route   POST /api/quizzes/submit
// @access  Private
exports.submitQuiz = catchAsync(async (req, res, next) => {
  const { quizId, answers, timeSpent } = req.body;

  const quiz = await Quiz.findById(quizId).populate('questions');
  if (!quiz) {
    return next(new AppError('Quiz not found', 404));
  }

  let correctCount = 0;
  const answersGiven = [];

  quiz.questions.forEach((q) => {
    const userAns = answers.find((a) => a.questionId.toString() === q._id.toString());
    const selectedIndex = userAns ? userAns.selectedIndex : null;
    const isCorrect = selectedIndex === q.correctAnswerIndex;

    if (isCorrect) correctCount += 1;

    answersGiven.push({
      questionId: q._id,
      selectedIndex,
      isCorrect,
    });
  });

  const totalQuestions = quiz.questions.length;
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const passed = percentage >= quiz.passScore;

  let xpEarned = 0;
  let coinsEarned = 0;

  if (passed) {
    xpEarned = Math.round((percentage / 100) * quiz.xpReward);
    coinsEarned = Math.round((percentage / 100) * quiz.coinReward);
  } else {
    xpEarned = 20; // Participation XP
  }

  // Save Quiz Attempt
  const attempt = await QuizAttempt.create({
    user: req.user.id,
    quiz: quizId,
    score: correctCount * 10,
    percentage,
    totalQuestions,
    correctAnswers: correctCount,
    wrongAnswers: totalQuestions - correctCount,
    timeSpent,
    xpEarned,
    coinsEarned,
    answersGiven,
    passed,
  });

  // Update user stats
  const user = await User.findById(req.user.id);
  user.stats.quizzesCompleted += 1;
  user.stats.totalAttempted += totalQuestions;
  user.stats.totalCorrect += correctCount;
  if (percentage === 100) {
    user.stats.perfectScores += 1;
  }
  await user.save();

  // Award XP and Coins
  const rewardResult = await xpService.awardXPAndCoins(
    req.user.id,
    xpEarned,
    coinsEarned,
    `Completed Quiz: ${quiz.title}`
  );

  res.status(200).json({
    status: 'success',
    data: {
      attempt,
      quiz: {
        title: quiz.title,
        questions: quiz.questions,
      },
      rewards: rewardResult,
    },
  });
});

// @desc    Get User Quiz Attempts History
// @route   GET /api/quizzes/history
// @access  Private
exports.getHistory = catchAsync(async (req, res, next) => {
  const attempts = await QuizAttempt.find({ user: req.user.id })
    .populate('quiz', 'title category difficulty xpReward')
    .sort('-createdAt');

  res.status(200).json({
    status: 'success',
    results: attempts.length,
    data: { attempts },
  });
});
