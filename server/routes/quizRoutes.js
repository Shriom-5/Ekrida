const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', quizController.getQuizzes);
router.get('/history', protect, quizController.getHistory);
router.get('/:id', protect, quizController.getQuizById);
router.post('/start', protect, quizController.startQuiz);
router.post('/submit', protect, quizController.submitQuiz);

module.exports = router;
