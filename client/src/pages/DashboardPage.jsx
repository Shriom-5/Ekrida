import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { fetchDailyFact, fetchDailyChallenges, claimChallengeReward, fetchUserProfile } from '../services/userService';
import { fetchQuizzes } from '../services/quizService';
import { useToast } from '../context/ToastContext';
import {
  Trophy,
  Zap,
  Flame,
  Coins,
  Brain,
  Gamepad2,
  Sparkles,
  ChevronRight,
  Award,
  CheckCircle2,
  Activity,
  ArrowUpRight,
  Clock,
} from 'lucide-react';

export default function DashboardPage() {
  const { user, updateUserState } = useAuth();
  const { showSuccess, showError } = useToast();
  const [dailyFact, setDailyFact] = useState(null);
  const [challenges, setChallenges] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [recentAttempts, setRecentAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [factRes, challengeRes, quizRes, profileRes] = await Promise.all([
          fetchDailyFact(),
          fetchDailyChallenges(),
          fetchQuizzes({ limit: 4 }),
          fetchUserProfile(),
        ]);
        setDailyFact(factRes.data.fact);
        setChallenges(challengeRes.data.challenges);
        setQuizzes(quizRes.data.quizzes);
        setRecentAttempts(profileRes.data.recentAttempts || []);
      } catch (err) {
        console.error('Failed loading dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboardData();
  }, []);

  const handleClaimReward = async (challengeId) => {
    try {
      const res = await claimChallengeReward(challengeId);
      showSuccess(res.message);
      if (res.data.reward?.user) {
        updateUserState(res.data.reward.user);
      }
    } catch (err) {
      showError(err.response?.data?.message || 'Could not claim reward');
    }
  };

  const nextLevelXp = (user?.level || 1) * 300;
  const currentXp = user?.xp || 0;
  const levelProgress = Math.min(100, Math.round((currentXp / nextLevelXp) * 100));

  const gameModes = [
    { title: 'KBC Millionaire', desc: '15 Levels, 3 Lifelines', icon: Trophy, color: 'from-amber-500 to-rose-500', path: '/games/kbc' },
    { title: 'Mental Ability', desc: 'Series, Logic, Codes', icon: Brain, color: 'from-cyan-500 to-blue-600', path: '/games/mental-ability' },
    { title: 'Crossword Puzzle', desc: 'Grid solving clues', icon: Gamepad2, color: 'from-violet-500 to-purple-600', path: '/games/crossword' },
    { title: '3D Memory Flip', desc: 'Matching concept pairs', icon: Sparkles, color: 'from-emerald-500 to-teal-600', path: '/games/memory' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Hero Header */}
      <div className="relative glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 overflow-hidden">
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-violet-600/20 rounded-full blur-[80px] pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-black font-heading text-white">
                Welcome back, <span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">{user?.name}</span>!
              </h1>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-950/80 text-violet-300 border border-violet-500/30">
                LVL {user?.level || 1}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              Ready to conquer today's challenges and dominate the global leaderboard?
            </p>
          </div>

          {/* Quick Action Button */}
          <Link
            to="/games/kbc"
            className="px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white shadow-lg shadow-violet-600/30 transition-all transform hover:-translate-y-0.5 shrink-0 flex items-center gap-2"
          >
            <Trophy className="w-4 h-4" />
            <span>Play KBC Mode</span>
          </Link>
        </div>

        {/* Level XP Progress Bar */}
        <div className="mt-6 pt-6 border-t border-slate-800/80">
          <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2">
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>Level {user?.level || 1} Progress</span>
            </span>
            <span className="text-cyan-300">{currentXp} / {nextLevelXp} XP ({levelProgress}%)</span>
          </div>
          <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${levelProgress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400 shadow-glow"
            />
          </div>
        </div>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800/80 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-violet-950/80 border border-violet-500/30 flex items-center justify-center text-violet-400">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 block">Total XP</span>
            <span className="text-xl font-bold text-white">{user?.xp?.toLocaleString() || 0}</span>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800/80 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-950/80 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Coins className="w-6 h-6 fill-amber-400" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 block">Coins Wallet</span>
            <span className="text-xl font-bold text-amber-300">{user?.coins || 0}</span>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800/80 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-rose-950/80 border border-rose-500/30 flex items-center justify-center text-rose-400 animate-pulse">
            <Flame className="w-6 h-6 fill-rose-500" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 block">Daily Streak</span>
            <span className="text-xl font-bold text-rose-300">{user?.streak?.currentStreak || 1} Days</span>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800/80 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 block">Quizzes Solved</span>
            <span className="text-xl font-bold text-cyan-300">{user?.stats?.quizzesCompleted || 0}</span>
          </div>
        </div>
      </div>

      {/* Quick Arena Launchers */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white font-heading">Gamified Arenas</h2>
          <Link to="/quizzes" className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1">
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {gameModes.map((game, idx) => {
            const Icon = game.icon;
            return (
              <Link
                key={idx}
                to={game.path}
                className="glass-card p-5 rounded-2xl border border-slate-800 group hover:border-violet-500/50 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${game.color} p-2.5 text-white shadow-md`}>
                    <Icon className="w-full h-full" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white group-hover:text-cyan-300 transition-colors">
                    {game.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">{game.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Two Column Grid: Daily Challenges & Daily Fact */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Daily Challenges Column (2 cols) */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <Flame className="w-5 h-5 text-rose-500 fill-rose-500" />
              <span>Today's Daily Challenges</span>
            </h3>
            <span className="text-xs text-slate-400">Resets daily</span>
          </div>

          <div className="space-y-3">
            {challenges.map((c) => (
              <div
                key={c._id}
                className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="text-sm font-bold text-white">{c.title}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{c.description}</p>
                  <div className="flex items-center gap-3 mt-2 text-[11px] font-semibold">
                    <span className="text-violet-400">+{c.xpReward} XP</span>
                    <span className="text-amber-400">+{c.coinReward} Coins</span>
                  </div>
                </div>

                <button
                  onClick={() => handleClaimReward(c._id)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-violet-600/30 hover:bg-violet-600 text-violet-200 border border-violet-500/40 transition-all shrink-0 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Claim</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Fact Sidebar Card */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col justify-between bg-gradient-to-b from-violet-950/20 to-transparent">
          <div>
            <div className="flex items-center gap-2 text-violet-400 mb-3">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <span className="text-xs font-extrabold uppercase tracking-wider">Fact of the Day</span>
            </div>
            <h4 className="font-bold text-base text-white">{dailyFact?.title || 'Knowledge Spark'}</h4>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              {dailyFact?.content || 'Light travels at 299,792 km/sec in a vacuum! Keep learning every day to power your intellect.'}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Category: {dailyFact?.category || 'Science'}</span>
            <span className="flex items-center gap-1 text-rose-400 font-semibold">
              ❤️ {dailyFact?.likesCount || 142}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
