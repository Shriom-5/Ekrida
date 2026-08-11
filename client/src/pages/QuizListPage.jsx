import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchQuizzes } from '../services/quizService';
import { Search, Filter, Clock, Zap, Coins, Play, HelpCircle } from 'lucide-react';

export default function QuizListPage() {
  const [quizzes, setQuizzes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadQuizzes = async () => {
      setLoading(true);
      try {
        const res = await fetchQuizzes({
          category: selectedCategory,
          difficulty: selectedDifficulty,
          search,
        });
        setQuizzes(res.data.quizzes);
        setCategories(res.data.categories);
      } catch (err) {
        console.error('Failed loading quizzes:', err);
      } finally {
        setLoading(false);
      }
    };
    loadQuizzes();
  }, [selectedCategory, selectedDifficulty, search]);

  return (
    <div className="space-y-6">
      {/* Search & Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-white">Quiz Arena</h1>
          <p className="text-xs text-slate-400">Choose a quiz, score high, and claim instant XP rewards</p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search quizzes..."
            className="w-full bg-slate-900 border border-slate-800 focus:border-violet-500 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white focus:outline-none"
          />
        </div>
      </div>

      {/* Category Pills & Filters */}
      <div className="flex flex-wrap items-center gap-2 pb-2 overflow-x-auto">
        <button
          onClick={() => setSelectedCategory('')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            selectedCategory === '' ? 'bg-violet-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          All Categories
        </button>

        {categories.map((cat) => (
          <button
            key={cat._id}
            onClick={() => setSelectedCategory(cat._id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === cat._id ? 'bg-violet-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            {cat.name}
          </button>
        ))}

        {/* Difficulty selector */}
        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          className="ml-auto bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 rounded-xl px-3 py-2 focus:outline-none"
        >
          <option value="">All Difficulties</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      {/* Quiz Cards Grid */}
      {loading ? (
        <div className="text-center py-12 text-slate-500 animate-pulse">Loading Quiz Arena...</div>
      ) : quizzes.length === 0 ? (
        <div className="text-center py-12 glass-panel rounded-3xl text-slate-400">
          No quizzes found matching filters.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <div
              key={quiz._id}
              className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col justify-between group hover:border-violet-500/50 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-violet-950 text-violet-300 border border-violet-500/30">
                    {quiz.category?.name || 'General'}
                  </span>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                    quiz.difficulty === 'easy' ? 'bg-emerald-950 text-emerald-400' : quiz.difficulty === 'hard' ? 'bg-rose-950 text-rose-400' : 'bg-amber-950 text-amber-400'
                  }`}>
                    {quiz.difficulty}
                  </span>
                </div>

                <h3 className="font-bold text-base text-white group-hover:text-cyan-300 transition-colors">
                  {quiz.title}
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed line-clamp-2">
                  {quiz.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{Math.round(quiz.timeLimit / 60)} mins</span>
                  </span>
                  <span className="flex items-center gap-1 text-violet-400">
                    <Zap className="w-3.5 h-3.5 fill-violet-400" />
                    <span>+{quiz.xpReward} XP</span>
                  </span>
                  <span className="flex items-center gap-1 text-amber-400">
                    <Coins className="w-3.5 h-3.5 fill-amber-400" />
                    <span>+{quiz.coinReward}</span>
                  </span>
                </div>

                <Link
                  to={`/quizzes/play/${quiz._id}`}
                  className="w-full py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white shadow-lg shadow-violet-600/25 transition-all flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start Quiz Challenge</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
