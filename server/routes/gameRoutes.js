const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/kbc', gameController.getKBCQuestions);
router.post('/kbc/submit', gameController.submitKBCGame);
router.get('/mental-ability', gameController.getMentalAbilityQuestions);
router.get('/crossword', gameController.getCrosswordData);
router.get('/memory', gameController.getMemoryGameData);
router.get('/drag-drop', gameController.getDragDropData);
router.post('/submit-game', gameController.submitGameResult);

module.exports = router;
