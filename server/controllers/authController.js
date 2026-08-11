const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Admin = require('../models/Admin');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'ekrida_super_secret_jwt_key_gamified_learning_2026', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

const sendTokenResponse = (user, statusCode, res, message = 'Success') => {
  const token = signToken(user._id);

  // Remove password from output
  user.password = undefined;

  res.status(statusCode).json({
    status: 'success',
    message,
    token,
    data: {
      user,
    },
  });
};

// @desc    Register Student
// @route   POST /api/auth/register
// @access  Public
exports.register = catchAsync(async (req, res, next) => {
  const { name, email, password, role } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return next(new AppError('Email address already registered', 400));
  }

  const userRole = role === 'admin' ? 'admin' : 'student';

  const user = await User.create({
    name,
    email,
    password,
    role: userRole,
  });

  if (userRole === 'admin') {
    await Admin.create({ user: user._id });
  }

  sendTokenResponse(user, 201, res, 'Registration successful! Welcome to Ekrida.');
});

// @desc    Login User
// @route   POST /api/auth/login
// @access  Public
exports.login = catchAsync(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new AppError('Please provide email and password', 400));
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    return next(new AppError('Invalid email or password', 401));
  }

  // Update streak if active on new day
  const today = new Date().setHours(0, 0, 0, 0);
  const lastActive = new Date(user.streak.lastActiveDate).setHours(0, 0, 0, 0);
  const diffDays = Math.round((today - lastActive) / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    user.streak.currentStreak += 1;
    if (user.streak.currentStreak > user.streak.highestStreak) {
      user.streak.highestStreak = user.streak.currentStreak;
    }
  } else if (diffDays > 1) {
    user.streak.currentStreak = 1;
  }
  user.streak.lastActiveDate = new Date();
  await user.save({ validateBeforeSave: false });

  sendTokenResponse(user, 200, res, 'Login successful');
});

// @desc    Logout User
// @route   POST /api/auth/logout
// @access  Private
exports.logout = catchAsync(async (req, res, next) => {
  res.status(200).json({
    status: 'success',
    message: 'Logged out successfully',
  });
});

// @desc    Get Current User
// @route   GET /api/auth/me
// @access  Private
exports.getMe = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.user.id).populate('badges').populate('achievements.achievement');
  res.status(200).json({
    status: 'success',
    data: {
      user,
    },
  });
});

// @desc    Forgot Password
// @route   POST /api/auth/forgot-password
// @access  Public
exports.forgotPassword = catchAsync(async (req, res, next) => {
  const { email } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    return next(new AppError('No user found with that email address', 404));
  }

  // Demo simulated password reset link token
  res.status(200).json({
    status: 'success',
    message: 'Password reset link sent to your email (simulated for demo). Use reset code: EKRIDA2026',
  });
});

// @desc    Reset Password
// @route   POST /api/auth/reset-password
// @access  Public
exports.resetPassword = catchAsync(async (req, res, next) => {
  const { email, resetCode, newPassword } = req.body;

  if (resetCode !== 'EKRIDA2026') {
    return next(new AppError('Invalid or expired reset code', 400));
  }

  const user = await User.findOne({ email });
  if (!user) {
    return next(new AppError('User not found', 404));
  }

  user.password = newPassword;
  await user.save();

  sendTokenResponse(user, 200, res, 'Password successfully reset. You are now logged in.');
});
