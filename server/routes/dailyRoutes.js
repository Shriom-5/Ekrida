const express = require('express');
const router = express.Router();
const dailyController = require('../controllers/dailyController');
const { protect } = require('../middleware/authMiddleware');

router.get('/fact', dailyController.getDailyFact);
router.get('/challenges', protect, dailyController.getDailyChallenges);
router.post('/claim', protect, dailyController.claimChallengeReward);

module.exports = router;
