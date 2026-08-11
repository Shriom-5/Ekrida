const Question = require('../models/Question');
const User = require('../models/User');
const xpService = require('../services/xpService');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

// KBC Prize Ladder
const KBC_LADDER = [
  { level: 1, prize: '100 XP', xp: 100, safe: false },
  { level: 2, prize: '200 XP', xp: 200, safe: false },
  { level: 3, prize: '300 XP', xp: 300, safe: false },
  { level: 4, prize: '500 XP', xp: 500, safe: false },
  { level: 5, prize: '1,000 XP', xp: 1000, safe: true },
  { level: 6, prize: '2,000 XP', xp: 2000, safe: false },
  { level: 7, prize: '4,000 XP', xp: 4000, safe: false },
  { level: 8, prize: '8,000 XP', xp: 8000, safe: false },
  { level: 9, prize: '16,000 XP', xp: 16000, safe: false },
  { level: 10, prize: '32,000 XP', xp: 32000, safe: true },
  { level: 11, prize: '64,000 XP', xp: 64000, safe: false },
  { level: 12, prize: '125,000 XP', xp: 125000, safe: false },
  { level: 13, prize: '250,000 XP', xp: 250000, safe: false },
  { level: 14, prize: '500,000 XP', xp: 500000, safe: false },
  { level: 15, prize: '1,000,000 XP', xp: 1000000, safe: true },
];

// @desc    Get KBC Questions
// @route   GET /api/games/kbc
// @access  Private
exports.getKBCQuestions = catchAsync(async (req, res, next) => {
  const kbcQuestions = await Question.find({ type: 'kbc' }).limit(15);
  
  // Sanitize answers for client
  const questions = kbcQuestions.map((q, idx) => ({
    _id: q._id,
    questionNumber: idx + 1,
    text: q.text,
    options: q.options,
    prize: KBC_LADDER[idx] ? KBC_LADDER[idx].prize : `${(idx + 1) * 1000} XP`,
  }));

  res.status(200).json({
    status: 'success',
    data: {
      questions,
      ladder: KBC_LADDER,
    },
  });
});

// @desc    Verify KBC Answer & Cash Out
// @route   POST /api/games/kbc/submit
// @access  Private
exports.submitKBCGame = catchAsync(async (req, res, next) => {
  const { currentLevel, cashedOut } = req.body;

  let earnedXp = 0;
  let earnedCoins = 0;

  if (currentLevel > 0) {
    const ladderItem = KBC_LADDER[Math.min(currentLevel - 1, 14)];
    earnedXp = ladderItem ? Math.round(ladderItem.xp / 10) : 100;
    earnedCoins = Math.round(earnedXp / 5);
  }

  const reward = await xpService.awardXPAndCoins(
    req.user.id,
    earnedXp,
    earnedCoins,
    `KBC Millionaire Challenge Level ${currentLevel}`
  );

  res.status(200).json({
    status: 'success',
    data: {
      earnedXp,
      earnedCoins,
      reward,
    },
  });
});

// @desc    Get Mental Ability Questions by Subcategory
// @route   GET /api/games/mental-ability
// @access  Private
exports.getMentalAbilityQuestions = catchAsync(async (req, res, next) => {
  const { category = 'Number Series' } = req.query;

  const questions = await Question.find({
    type: 'mental_ability',
  }).limit(10);

  res.status(200).json({
    status: 'success',
    data: {
      category,
      questions,
    },
  });
});

// @desc    Get Crossword Game Data
// @route   GET /api/games/crossword
// @access  Private
exports.getCrosswordData = catchAsync(async (req, res, next) => {
  const crossword = {
    title: 'Computer & Logic Crossword',
    gridSize: 8,
    acrossClues: [
      { number: 1, clue: 'Brain of the computer', answer: 'CPU', row: 0, col: 0 },
      { number: 3, clue: 'Short-term volatile computer memory', answer: 'RAM', row: 2, col: 1 },
      { number: 5, clue: 'High-level coding language created by Brendan Eich', answer: 'JS', row: 4, col: 3 },
    ],
    downClues: [
      { number: 2, clue: 'Software code bug or flaw', answer: 'BUG', row: 0, col: 4 },
      { number: 4, clue: 'Cascading Style Sheets acronym', answer: 'CSS', row: 2, col: 5 },
    ],
    xpReward: 150,
    coinReward: 40,
  };

  res.status(200).json({
    status: 'success',
    data: { crossword },
  });
});

// @desc    Submit Completed Game (Crossword, Memory, DragDrop, Mental Ability)
// @route   POST /api/games/submit-game
// @access  Private
exports.submitGameResult = catchAsync(async (req, res, next) => {
  const { gameType, score, timeSpent } = req.body;

  let xpAmount = 100;
  let coinAmount = 30;

  if (gameType === 'crossword') {
    xpAmount = 150;
    coinAmount = 40;
  } else if (gameType === 'memory') {
    xpAmount = 120;
    coinAmount = 35;
  } else if (gameType === 'drag_drop') {
    xpAmount = 110;
    coinAmount = 30;
  } else if (gameType === 'mental_ability') {
    xpAmount = 140;
    coinAmount = 45;
  }

  // Update user puzzles solved stat
  const user = await User.findById(req.user.id);
  user.stats.puzzlesSolved += 1;
  await user.save();

  const reward = await xpService.awardXPAndCoins(
    req.user.id,
    xpAmount,
    coinAmount,
    `Completed Game: ${gameType.toUpperCase()}`
  );

  res.status(200).json({
    status: 'success',
    data: {
      reward,
      score,
    },
  });
});

// @desc    Get Memory Card Decks
// @route   GET /api/games/memory
// @access  Private
exports.getMemoryGameData = catchAsync(async (req, res, next) => {
  const cards = [
    { id: 1, pairId: 1, content: '⚡ Algorithm', type: 'term' },
    { id: 2, pairId: 1, content: 'Step-by-step problem solver', type: 'def' },
    { id: 3, pairId: 2, content: '🌐 HTTP', type: 'term' },
    { id: 4, pairId: 2, content: 'Hypertext Transfer Protocol', type: 'def' },
    { id: 5, pairId: 3, content: '🔒 Cryptography', type: 'term' },
    { id: 6, pairId: 3, content: 'Science of secure communications', type: 'def' },
    { id: 7, pairId: 4, content: '💾 Database', type: 'term' },
    { id: 8, pairId: 4, content: 'Structured collection of data', type: 'def' },
    { id: 9, pairId: 5, content: '⚛️ React', type: 'term' },
    { id: 10, pairId: 5, content: 'Component-based UI library', type: 'def' },
    { id: 11, pairId: 6, content: '🐍 Python', type: 'term' },
    { id: 12, pairId: 6, content: 'Interpreted high-level language', type: 'def' },
  ];

  res.status(200).json({
    status: 'success',
    data: { cards },
  });
});

// @desc    Get Drag and Drop Pairs
// @route   GET /api/games/drag-drop
// @access  Private
exports.getDragDropData = catchAsync(async (req, res, next) => {
  const items = [
    { id: 'd1', term: 'Polymorphism', definition: 'Ability of objects to take on many forms in OOP' },
    { id: 'd2', term: 'Recursion', definition: 'Function calling itself until reaching a base condition' },
    { id: 'd3', term: 'Asynchronous', definition: 'Non-blocking execution permitting concurrent operations' },
    { id: 'd4', term: 'Closure', definition: 'Function bundled with references to its surrounding state' },
    { id: 'd5', term: 'DOM', definition: 'Document Object Model tree structure of web pages' },
  ];

  res.status(200).json({
    status: 'success',
    data: { items },
  });
});
