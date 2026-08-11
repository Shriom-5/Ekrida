const User = require('../models/User');
const Quiz = require('../models/Quiz');
const Question = require('../models/Question');
const Category = require('../models/Category');
const QuizAttempt = require('../models/QuizAttempt');
const DailyFact = require('../models/DailyFact');
const DailyChallenge = require('../models/DailyChallenge');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

// @desc    Get Admin Overview Analytics
// @route   GET /api/admin/analytics
// @access  Private/Admin
exports.getAnalytics = catchAsync(async (req, res, next) => {
  const totalUsers = await User.countDocuments({ role: 'student' });
  const totalQuizzes = await Quiz.countDocuments({});
  const totalQuestions = await Question.countDocuments({});
  const totalAttempts = await QuizAttempt.countDocuments({});

  const recentAttempts = await QuizAttempt.find({})
    .populate('user', 'name email avatar')
    .populate('quiz', 'title category')
    .sort('-createdAt')
    .limit(10);

  const topPerformers = await User.find({ role: 'student' })
    .select('name email xp level coins streak')
    .sort('-xp')
    .limit(5);

  res.status(200).json({
    status: 'success',
    data: {
      stats: {
        totalUsers,
        totalQuizzes,
        totalQuestions,
        totalAttempts,
      },
      recentAttempts,
      topPerformers,
    },
  });
});

// @desc    Get All Users with Pagination & Filter
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getUsers = catchAsync(async (req, res, next) => {
  const users = await User.find({}).sort('-createdAt');
  res.status(200).json({
    status: 'success',
    results: users.length,
    data: { users },
  });
});

// @desc    Update User Role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
exports.updateUserRole = catchAsync(async (req, res, next) => {
  const { role } = req.body;
  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
  res.status(200).json({
    status: 'success',
    message: `User role updated to ${role}`,
    data: { user },
  });
});

// @desc    Delete User
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
exports.deleteUser = catchAsync(async (req, res, next) => {
  await User.findByIdAndDelete(req.params.id);
  res.status(200).json({
    status: 'success',
    message: 'User deleted successfully',
  });
});

// @desc    Create Category
// @route   POST /api/admin/categories
// @access  Private/Admin
exports.createCategory = catchAsync(async (req, res, next) => {
  const category = await Category.create(req.body);
  res.status(201).json({
    status: 'success',
    data: { category },
  });
});

// @desc    Create Quiz
// @route   POST /api/admin/quizzes
// @access  Private/Admin
exports.createQuiz = catchAsync(async (req, res, next) => {
  const quiz = await Quiz.create(req.body);
  await Category.findByIdAndUpdate(quiz.category, { $inc: { quizCount: 1 } });
  res.status(201).json({
    status: 'success',
    data: { quiz },
  });
});

// @desc    Update Quiz
// @route   PUT /api/admin/quizzes/:id
// @access  Private/Admin
exports.updateQuiz = catchAsync(async (req, res, next) => {
  const quiz = await Quiz.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.status(200).json({
    status: 'success',
    data: { quiz },
  });
});

// @desc    Delete Quiz
// @route   DELETE /api/admin/quizzes/:id
// @access  Private/Admin
exports.deleteQuiz = catchAsync(async (req, res, next) => {
  await Quiz.findByIdAndDelete(req.params.id);
  res.status(200).json({
    status: 'success',
    message: 'Quiz deleted successfully',
  });
});

// @desc    Add Question to Quiz
// @route   POST /api/admin/questions
// @access  Private/Admin
exports.addQuestion = catchAsync(async (req, res, next) => {
  const question = await Question.create(req.body);
  if (req.body.quiz) {
    await Quiz.findByIdAndUpdate(req.body.quiz, { $push: { questions: question._id } });
  }
  res.status(201).json({
    status: 'success',
    data: { question },
  });
});

// @desc    Create Daily Fact
// @route   POST /api/admin/daily-facts
// @access  Private/Admin
exports.createDailyFact = catchAsync(async (req, res, next) => {
  const fact = await DailyFact.create(req.body);
  res.status(201).json({
    status: 'success',
    data: { fact },
  });
});

// @desc    Create Daily Challenge
// @route   POST /api/admin/daily-challenges
// @access  Private/Admin
exports.createDailyChallenge = catchAsync(async (req, res, next) => {
  const challenge = await DailyChallenge.create(req.body);
  res.status(201).json({
    status: 'success',
    data: { challenge },
  });
});
