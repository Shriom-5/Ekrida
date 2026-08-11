const User = require('../models/User');
const catchAsync = require('../utils/catchAsync');

// @desc    Get Leaderboard (Daily, Weekly, Monthly, Overall)
// @route   GET /api/leaderboard
// @access  Public
exports.getLeaderboard = catchAsync(async (req, res, next) => {
  const { timeframe = 'overall', limit = 20 } = req.query;

  // Aggregate users sorted by XP
  const topUsers = await User.find({ role: 'student' })
    .select('name avatar level xp coins streak stats')
    .sort('-xp')
    .limit(parseInt(limit));

  // Compute rank positions
  const leaderboard = topUsers.map((user, idx) => ({
    rank: idx + 1,
    _id: user._id,
    name: user.name,
    avatar: user.avatar,
    level: user.level,
    xp: user.xp,
    coins: user.coins,
    streak: user.streak.currentStreak,
    quizzesCompleted: user.stats.quizzesCompleted,
  }));

  const top3 = leaderboard.slice(0, 3);

  let userRank = null;
  if (req.user) {
    const currentPos = leaderboard.findIndex((u) => u._id.toString() === req.user.id.toString());
    if (currentPos !== -1) {
      userRank = leaderboard[currentPos];
    } else {
      const aheadCount = await User.countDocuments({ role: 'student', xp: { $gt: req.user.xp } });
      userRank = {
        rank: aheadCount + 1,
        _id: req.user._id,
        name: req.user.name,
        avatar: req.user.avatar,
        level: req.user.level,
        xp: req.user.xp,
        coins: req.user.coins,
        streak: req.user.streak.currentStreak,
      };
    }
  }

  res.status(200).json({
    status: 'success',
    data: {
      timeframe,
      top3,
      leaderboard,
      userRank,
    },
  });
});
