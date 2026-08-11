const express = require('express');
const router = express.Router();
const leaderboardController = require('../controllers/leaderboardController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', (req, res, next) => {
  // Allow optional token verification to attach req.user if logged in
  if (req.headers.authorization) {
    return protect(req, res, () => leaderboardController.getLeaderboard(req, res, next));
  }
  leaderboardController.getLeaderboard(req, res, next);
});

module.exports = router;
