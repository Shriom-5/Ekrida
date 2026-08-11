const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const User = require('../models/User');
const Admin = require('../models/Admin');
const Category = require('../models/Category');
const Quiz = require('../models/Quiz');
const Question = require('../models/Question');
const Achievement = require('../models/Achievement');
const Badge = require('../models/Badge');
const Level = require('../models/Level');
const DailyFact = require('../models/DailyFact');
const DailyChallenge = require('../models/DailyChallenge');
const connectDB = require('../config/db');

const seedData = async () => {
  try {
    await connectDB();

    console.log('🧹 Clearing existing database collections...');
    await User.deleteMany({});
    await Admin.deleteMany({});
    await Category.deleteMany({});
    await Quiz.deleteMany({});
    await Question.deleteMany({});
    await Achievement.deleteMany({});
    await Badge.deleteMany({});
    await Level.deleteMany({});
    await DailyFact.deleteMany({});
    await DailyChallenge.deleteMany({});

    console.log('🌱 Seeding Levels...');
    const levelsData = [
      { levelNumber: 1, title: 'Novice Scholar', requiredXp: 0, coinReward: 50 },
      { levelNumber: 2, title: 'Apprentice Thinker', requiredXp: 200, coinReward: 75 },
      { levelNumber: 3, title: 'Knowledge Explorer', requiredXp: 500, coinReward: 100 },
      { levelNumber: 4, title: 'Logic Specialist', requiredXp: 1000, coinReward: 150 },
      { levelNumber: 5, title: 'Grandmaster Strategist', requiredXp: 2000, coinReward: 250 },
    ];
    await Level.insertMany(levelsData);

    console.log('🌱 Seeding Badges & Achievements...');
    const badgesData = [
      { name: 'Quiz Novice', description: 'Complete your first quiz', icon: 'Award', color: '#10B981', requirement: '1 Quiz' },
      { name: 'Quiz Master', description: 'Complete 10 quizzes', icon: 'Crown', color: '#F59E0B', requirement: '10 Quizzes' },
      { name: 'Sharpshooter', description: 'Score 100% on any quiz', icon: 'Target', color: '#EC4899', requirement: '1 Perfect Score' },
      { name: 'Streak Warrior', description: 'Maintain a 7-day login streak', icon: 'Flame', color: '#EF4444', requirement: '7 Days' },
      { name: 'XP Veteran', description: 'Accumulate over 1,000 XP', icon: 'Zap', color: '#8B5CF6', requirement: '1,000 XP' },
      { name: 'Puzzle Solver', description: 'Solve 5 mental puzzles', icon: 'Puzzle', color: '#06B6D4', requirement: '5 Puzzles' },
    ];
    const createdBadges = await Badge.insertMany(badgesData);

    const achievementsData = [
      { code: 'FIRST_QUIZ', title: 'First Steps', description: 'Completed your very first quiz on Ekrida!', xpReward: 100, coinReward: 25, requirementType: 'quiz_count', requirementValue: 1 },
      { code: 'PERFECT_SCORE', title: 'Flawless Victory', description: 'Scored 100% on a timed quiz challenge', xpReward: 250, coinReward: 50, requirementType: 'perfect_score', requirementValue: 1 },
      { code: 'SEVEN_DAY_STREAK', title: 'Unstoppable Momentum', description: 'Logged in for 7 consecutive days', xpReward: 300, coinReward: 75, requirementType: 'streak_days', requirementValue: 7 },
      { code: '1000_XP_CLUB', title: 'High Achiever', description: 'Reached the prestigious 1,000 XP threshold', xpReward: 500, coinReward: 100, requirementType: 'total_xp', requirementValue: 1000 },
    ];
    await Achievement.insertMany(achievementsData);

    console.log('🌱 Seeding Users & Admin...');
    const adminUser = await User.create({
      name: 'Ekrida Admin',
      email: 'admin@ekrida.com',
      password: 'AdminPass123!',
      role: 'admin',
      level: 10,
      xp: 15400,
      coins: 2500,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      bio: 'Master Platform Moderator',
      badges: [createdBadges[0]._id, createdBadges[1]._id],
    });

    await Admin.create({ user: adminUser._id });

    const studentUser = await User.create({
      name: 'Alex Gamer Scholar',
      email: 'student@ekrida.com',
      password: 'Password123!',
      role: 'student',
      level: 3,
      xp: 850,
      coins: 340,
      streak: { currentStreak: 5, highestStreak: 5, lastActiveDate: new Date() },
      stats: { quizzesCompleted: 4, perfectScores: 1, puzzlesSolved: 3, totalCorrect: 28, totalAttempted: 32 },
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      bio: 'Ready to top the global leaderboard!',
      badges: [createdBadges[0]._id, createdBadges[2]._id],
    });

    // Additional leaderboard users
    await User.create([
      { name: 'Aria Stark', email: 'aria@ekrida.com', password: 'Password123!', role: 'student', level: 5, xp: 2450, coins: 890, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80', streak: { currentStreak: 12, highestStreak: 12 } },
      { name: 'Marcus Brody', email: 'marcus@ekrida.com', password: 'Password123!', role: 'student', level: 4, xp: 1890, coins: 620, avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80', streak: { currentStreak: 8, highestStreak: 9 } },
      { name: 'Elena Rostova', email: 'elena@ekrida.com', password: 'Password123!', role: 'student', level: 4, xp: 1420, coins: 450, avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80', streak: { currentStreak: 4, highestStreak: 6 } },
    ]);

    console.log('🌱 Seeding Categories...');
    const categoriesData = [
      { name: 'Computer Science', slug: 'computer-science', description: 'Web dev, algorithms, and logic', icon: 'Code', color: '#8B5CF6' },
      { name: 'Logical Reasoning', slug: 'logical-reasoning', description: 'Mental ability and series puzzles', icon: 'Brain', color: '#06B6D4' },
      { name: 'General Science', slug: 'general-science', description: 'Physics, biology, and astronomy', icon: 'Atom', color: '#10B981' },
      { name: 'World History', slug: 'world-history', description: 'Ancient civilizations and modern epics', icon: 'Globe', color: '#F59E0B' },
    ];
    const createdCategories = await Category.insertMany(categoriesData);

    console.log('🌱 Seeding Quizzes & Questions...');

    // Quiz 1: Full-Stack JavaScript Mastery
    const csQuiz = await Quiz.create({
      title: 'Full-Stack JavaScript Mastery',
      description: 'Test your knowledge of Modern JS, React Hooks, Node.js runtime, and async control flow.',
      category: createdCategories[0]._id,
      difficulty: 'medium',
      timeLimit: 300,
      xpReward: 200,
      coinReward: 50,
      passScore: 60,
    });

    const csQuestions = await Question.insertMany([
      {
        quiz: csQuiz._id,
        category: createdCategories[0]._id,
        text: 'Which array method in JavaScript returns a new array with all elements that pass the implemented test?',
        type: 'multiple_choice',
        options: [
          { id: 'a', text: 'filter()' },
          { id: 'b', text: 'map()' },
          { id: 'c', text: 'reduce()' },
          { id: 'd', text: 'forEach()' },
        ],
        correctAnswerIndex: 0,
        explanation: 'Array.prototype.filter() creates a shallow copy of a portion of a given array, filtered down to just the elements that pass the test.',
        hint: 'It filters out unwanted items.',
      },
      {
        quiz: csQuiz._id,
        category: createdCategories[0]._id,
        text: 'What does the Virtual DOM in React primarily optimize?',
        type: 'multiple_choice',
        options: [
          { id: 'a', text: 'Database query speed' },
          { id: 'b', text: 'Direct DOM manipulation overhead' },
          { id: 'c', text: 'Network request payload size' },
          { id: 'd', text: 'CSS parsing speed' },
        ],
        correctAnswerIndex: 1,
        explanation: 'React uses the Virtual DOM to batch updates and calculate minimal diffs before repainting the real DOM.',
        hint: 'Think about repainting browser DOM nodes.',
      },
      {
        quiz: csQuiz._id,
        category: createdCategories[0]._id,
        text: 'Which keyword is used to pause asynchronous execution inside an async function?',
        type: 'multiple_choice',
        options: [
          { id: 'a', text: 'defer' },
          { id: 'b', text: 'yield' },
          { id: 'c', text: 'await' },
          { id: 'd', text: 'pause' },
        ],
        correctAnswerIndex: 2,
        explanation: 'The await operator is used to wait for a Promise inside an async function.',
        hint: 'Pairs with async.',
      },
      {
        quiz: csQuiz._id,
        category: createdCategories[0]._id,
        text: 'What is the default port number for Node.js Express apps when unspecified?',
        type: 'multiple_choice',
        options: [
          { id: 'a', text: '3000' },
          { id: 'b', text: '8080' },
          { id: 'c', text: '5000' },
          { id: 'd', text: 'No default, developer sets it' },
        ],
        correctAnswerIndex: 3,
        explanation: 'Express does not specify a default port; developers pass their preferred port to app.listen().',
        hint: 'It relies on process.env.PORT or developer assignment.',
      },
    ]);

    csQuiz.questions = csQuestions.map((q) => q._id);
    await csQuiz.save();

    // Quiz 2: KBC Quiz Millionaire
    const kbcQuiz = await Quiz.create({
      title: 'KBC Millionaire Challenge',
      description: 'Scale the 15-tier ladder with 3 lifelines: 50-50, Audience Poll, and Skip Question!',
      category: createdCategories[1]._id,
      difficulty: 'hard',
      timeLimit: 600,
      xpReward: 1000,
      coinReward: 250,
      passScore: 50,
    });

    const kbcQuestionsData = [
      { text: 'Which element has the chemical symbol "O"?', options: [{ id: 'a', text: 'Gold' }, { id: 'b', text: 'Oxygen' }, { id: 'c', text: 'Osmium' }, { id: 'd', text: 'Silver' }], correctAnswerIndex: 1 },
      { text: 'Which planet is known as the Red Planet?', options: [{ id: 'a', text: 'Venus' }, { id: 'b', text: 'Jupiter' }, { id: 'c', text: 'Mars' }, { id: 'd', text: 'Saturn' }], correctAnswerIndex: 2 },
      { text: 'What is the capital city of Japan?', options: [{ id: 'a', text: 'Kyoto' }, { id: 'b', text: 'Tokyo' }, { id: 'c', text: 'Osaka' }, { id: 'd', text: 'Seoul' }], correctAnswerIndex: 1 },
      { text: 'Who wrote the play "Romeo and Juliet"?', options: [{ id: 'a', text: 'Charles Dickens' }, { id: 'b', text: 'William Shakespeare' }, { id: 'c', text: 'Mark Twain' }, { id: 'd', text: 'Jane Austen' }], correctAnswerIndex: 1 },
      { text: 'What is the largest organ in the human body?', options: [{ id: 'a', text: 'Liver' }, { id: 'b', text: 'Brain' }, { id: 'c', text: 'Skin' }, { id: 'd', text: 'Heart' }], correctAnswerIndex: 2 },
    ].map((item) => ({
      quiz: kbcQuiz._id,
      category: createdCategories[1]._id,
      text: item.text,
      type: 'kbc',
      options: item.options,
      correctAnswerIndex: item.correctAnswerIndex,
      explanation: 'KBC Question verification.',
      hint: 'Think carefully before answering!',
    }));

    const kbcQuestions = await Question.insertMany(kbcQuestionsData);
    kbcQuiz.questions = kbcQuestions.map((q) => q._id);
    await kbcQuiz.save();

    // Mental Ability Questions
    await Question.insertMany([
      {
        category: createdCategories[1]._id,
        text: 'What comes next in the series: 2, 6, 12, 20, 30, ?',
        type: 'mental_ability',
        options: [
          { id: 'a', text: '38' },
          { id: 'b', text: '40' },
          { id: 'c', text: '42' },
          { id: 'd', text: '44' },
        ],
        correctAnswerIndex: 2,
        explanation: 'Differences are +4, +6, +8, +10. Next difference is +12, so 30 + 12 = 42.',
        hint: 'Look at the difference between consecutive numbers.',
      },
      {
        category: createdCategories[1]._id,
        text: 'If CAT is coded as 3120, how is DOG coded?',
        type: 'mental_ability',
        options: [
          { id: 'a', text: '4157' },
          { id: 'b', text: '41512' },
          { id: 'c', text: '3157' },
          { id: 'd', text: '4147' },
        ],
        correctAnswerIndex: 0,
        explanation: 'C=3, A=1, T=20. So D=4, O=15, G=7 -> 4157.',
        hint: 'Use alphabet position numbers.',
      },
    ]);

    console.log('🌱 Seeding Daily Facts & Challenges...');
    const todayStr = new Date().toISOString().split('T')[0];
    await DailyFact.create({
      title: 'Did You Know? The Speed of Light',
      content: 'Light travels at approximately 299,792 kilometers per second (186,282 miles per second) in a vacuum. It takes light from the Sun only 8 minutes and 20 seconds to reach Earth!',
      category: 'General Science',
      date: todayStr,
      icon: 'Zap',
      likesCount: 142,
    });

    await DailyChallenge.insertMany([
      { title: 'Quiz Sprinter', description: 'Complete 1 Full-Stack JavaScript Quiz today', taskType: 'complete_quiz', xpReward: 150, coinReward: 40, date: todayStr, expiresAt: new Date(Date.now() + 86400000) },
      { title: 'KBC Contender', description: 'Reach Level 5 in KBC Millionaire Mode', taskType: 'kbc_play', xpReward: 200, coinReward: 50, date: todayStr, expiresAt: new Date(Date.now() + 86400000) },
      { title: 'Puzzle Mastermind', description: 'Solve 1 Crossword Puzzle', taskType: 'crossword', xpReward: 120, coinReward: 30, date: todayStr, expiresAt: new Date(Date.now() + 86400000) },
    ]);

    console.log('✅ DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('==================================================');
    console.log('🔑 DEMO CREDENTIALS:');
    console.log('👉 Student: student@ekrida.com / Password123!');
    console.log('👉 Admin:   admin@ekrida.com   / AdminPass123!');
    console.log('==================================================');
  } catch (error) {
    console.error('❌ Seeding Failed:', error);
  }
};

module.exports = seedData;
