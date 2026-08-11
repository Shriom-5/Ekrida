const User = require('../models/User');
const QuizAttempt = require('../models/QuizAttempt');
const Achievement = require('../models/Achievement');
const Badge = require('../models/Badge');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

// @desc    Get User Profile
// @route   GET /api/users/profile
// @access  Private
exports.getProfile = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.user.id)
    .populate('badges')
    .populate('achievements.achievement');

  const attempts = await QuizAttempt.find({ user: req.user.id })
    .populate('quiz', 'title category difficulty')
    .sort('-createdAt')
    .limit(10);

  res.status(200).json({
    status: 'success',
    data: {
      user,
      recentAttempts: attempts,
    },
  });
});

// @desc    Update User Profile
// @route   PUT /api/users/profile
// @access  Private
exports.updateProfile = catchAsync(async (req, res, next) => {
  const { name, bio, avatar, activeTheme } = req.body;

  const fieldsToUpdate = {};
  if (name) fieldsToUpdate.name = name;
  if (bio) fieldsToUpdate.bio = bio;
  if (avatar) fieldsToUpdate.avatar = avatar;
  if (activeTheme) fieldsToUpdate.activeTheme = activeTheme;

  const user = await User.findByIdAndUpdate(req.user.id, fieldsToUpdate, {
    new: true,
    runValidators: true,
  }).populate('badges').populate('achievements.achievement');

  res.status(200).json({
    status: 'success',
    message: 'Profile updated successfully',
    data: { user },
  });
});

// @desc    Upload User Avatar
// @route   POST /api/users/avatar
// @access  Private
exports.uploadAvatar = catchAsync(async (req, res, next) => {
  if (!req.file) {
    return next(new AppError('Please upload an image file', 400));
  }

  const avatarUrl = `/uploads/${req.file.filename}`;
  const user = await User.findByIdAndUpdate(req.user.id, { avatar: avatarUrl }, { new: true });

  res.status(200).json({
    status: 'success',
    message: 'Avatar uploaded successfully',
    data: { avatar: user.avatar },
  });
});

// @desc    Change Password
// @route   PUT /api/users/change-password
// @access  Private
exports.changePassword = catchAsync(async (req, res, next) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user.id).select('+password');
  if (!(await user.matchPassword(currentPassword))) {
    return next(new AppError('Incorrect current password', 401));
  }

  user.password = newPassword;
  await user.save();

  res.status(200).json({
    status: 'success',
    message: 'Password updated successfully',
  });
});

// @desc    Get User Badges & Achievements
// @route   GET /api/users/achievements
// @access  Private
exports.getAchievements = catchAsync(async (req, res, next) => {
  const allAchievements = await Achievement.find({});
  const allBadges = await Badge.find({});
  const user = await User.findById(req.user.id)
    .populate('badges')
    .populate('achievements.achievement');

  res.status(200).json({
    status: 'success',
    data: {
      userAchievements: user.achievements,
      userBadges: user.badges,
      allAchievements,
      allBadges,
    },
  });
});
