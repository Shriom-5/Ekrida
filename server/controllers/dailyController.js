const DailyFact = require('../models/DailyFact');
const DailyChallenge = require('../models/DailyChallenge');
const xpService = require('../services/xpService');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

// @desc    Get Today's Fact
// @route   GET /api/daily/fact
// @access  Public
exports.getDailyFact = catchAsync(async (req, res, next) => {
  const today = new Date().toISOString().split('T')[0];

  let fact = await DailyFact.findOne({ date: today });
  if (!fact) {
    fact = await DailyFact.findOne({}).sort('-createdAt');
  }

  res.status(200).json({
    status: 'success',
    data: { fact },
  });
});

// @desc    Get Today's Challenges
// @route   GET /api/daily/challenges
// @access  Private
exports.getDailyChallenges = catchAsync(async (req, res, next) => {
  const today = new Date().toISOString().split('T')[0];

  let challenges = await DailyChallenge.find({ date: today });
  if (!challenges || challenges.length === 0) {
    challenges = await DailyChallenge.find({}).limit(3);
  }

  res.status(200).json({
    status: 'success',
    data: { challenges },
  });
});

// @desc    Claim Daily Challenge Reward
// @route   POST /api/daily/claim
// @access  Private
exports.claimChallengeReward = catchAsync(async (req, res, next) => {
  const { challengeId } = req.body;

  const challenge = await DailyChallenge.findById(challengeId);
  if (!challenge) {
    return next(new AppError('Challenge not found', 404));
  }

  const reward = await xpService.awardXPAndCoins(
    req.user.id,
    challenge.xpReward,
    challenge.coinReward,
    `Completed Daily Challenge: ${challenge.title}`
  );

  res.status(200).json({
    status: 'success',
    message: 'Challenge reward claimed successfully!',
    data: { reward },
  });
});
