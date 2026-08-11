const Badge = require('../models/Badge');
const Notification = require('../models/Notification');

exports.checkAndAwardBadges = async (user) => {
  try {
    const allBadges = await Badge.find({});
    const ownedBadgeIds = user.badges.map((b) => b.toString());

    for (const badge of allBadges) {
      if (ownedBadgeIds.includes(badge._id.toString())) continue;

      let eligible = false;
      if (badge.name === 'Quiz Novice' && user.stats.quizzesCompleted >= 1) eligible = true;
      if (badge.name === 'Quiz Master' && user.stats.quizzesCompleted >= 10) eligible = true;
      if (badge.name === 'Sharpshooter' && user.stats.perfectScores >= 1) eligible = true;
      if (badge.name === 'Streak Warrior' && user.streak.currentStreak >= 7) eligible = true;
      if (badge.name === 'XP Veteran' && user.xp >= 1000) eligible = true;
      if (badge.name === 'Puzzle Solver' && user.stats.puzzlesSolved >= 5) eligible = true;

      if (eligible) {
        user.badges.push(badge._id);
        await user.save();

        await Notification.create({
          user: user._id,
          title: '🏅 NEW BADGE UNLOCKED!',
          message: `You earned the '${badge.name}' badge!`,
          type: 'achievement',
        });
      }
    }
  } catch (err) {
    console.error('Badge Service Error:', err);
  }
};
