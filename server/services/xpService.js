const User = require('../models/User');
const Level = require('../models/Level');
const Notification = require('../models/Notification');
const ActivityLog = require('../models/ActivityLog');
const CoinTransaction = require('../models/CoinTransaction');
const badgeService = require('./badgeService');

/**
 * Calculates user level based on total XP
 */
exports.calculateLevel = (xp) => {
  if (xp < 200) return 1;
  if (xp < 500) return 2;
  if (xp < 1000) return 3;
  if (xp < 2000) return 4;
  if (xp < 3500) return 5;
  if (xp < 5500) return 6;
  if (xp < 8000) return 7;
  if (xp < 11000) return 8;
  if (xp < 15000) return 9;
  return Math.floor(10 + (xp - 15000) / 5000);
};

/**
 * Awards XP and Coins to a user, handles level up, activity logging and notifications
 */
exports.awardXPAndCoins = async (userId, xpAmount, coinAmount, actionDetails) => {
  const user = await User.findById(userId);
  if (!user) return null;

  const oldLevel = user.level;
  user.xp += xpAmount;
  user.coins += coinAmount;

  const newLevel = exports.calculateLevel(user.xp);
  let leveledUp = false;

  if (newLevel > oldLevel) {
    user.level = newLevel;
    leveledUp = true;

    // Send Level Up Notification
    await Notification.create({
      user: userId,
      title: '⚡ LEVEL UP!',
      message: `Congratulations! You reached Level ${newLevel}! Keep grinding!`,
      type: 'level_up',
    });
  }

  await user.save();

  // Log Activity
  await ActivityLog.create({
    user: userId,
    actionType: 'REWARD_EARNED',
    details: actionDetails,
    xpGained: xpAmount,
    coinsGained: coinAmount,
  });

  // Log Coin Transaction if coins > 0
  if (coinAmount > 0) {
    await CoinTransaction.create({
      user: userId,
      amount: coinAmount,
      type: 'earn',
      description: actionDetails,
    });
  }

  // Check Badge Eligibility
  await badgeService.checkAndAwardBadges(user);

  return {
    user,
    xpGained: xpAmount,
    coinsGained: coinAmount,
    leveledUp,
    newLevel,
  };
};
