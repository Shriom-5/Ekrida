import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Trophy,
  Gamepad2,
  Brain,
  Zap,
  Sparkles,
  Flame,
  Award,
  ChevronRight,
  ShieldCheck,
  CheckCircle,
} from 'lucide-react';

export default function LandingPage() {
  const games = [
    {
      title: 'KBC Millionaire Challenge',
      desc: '15 Progressive levels with 3 lifelines: 50-50, Audience Poll, and Skip Question!',
      icon: Trophy,
      color: 'from-amber-500 to-rose-500',
      tag: 'POPULAR',
      path: '/games/kbc',
    },
    {
      title: 'Mental Ability Suite',
      desc: 'Master Number Series, Logical Reasoning, Coding-Decoding, & Blood Relations.',
      icon: Brain,
      color: 'from-cyan-500 to-blue-600',
      tag: 'IQ BOOST',
      path: '/games/mental-ability',
    },
    {
      title: 'Logic Crossword Puzzle',
      desc: 'Solve interactive grids, decode clues, and boost your terminology skills.',
      icon: Gamepad2,
      color: 'from-violet-500 to-purple-600',
      tag: 'PUZZLE',
      path: '/games/crossword',
    },
    {
      title: '3D Memory Card Match',
      desc: 'Match terms with definitions in high-speed 3D card flips with combo multipliers.',
      icon: Sparkles,
      color: 'from-emerald-500 to-teal-600',
      tag: 'SPEED',
      path: '/games/memory',
    },
  ];

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 overflow-hidden relative">
      {/* Background Animated Gradient Blobs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Hero Header Nav */}
      <header className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-400 p-[2px] shadow-lg shadow-violet-500/30">
            <div className="w-full h-full bg-[#090D16] rounded-[10px] flex items-center justify-center font-black text-transparent bg-clip-text bg-gradient-to-tr from-violet-400 to-cyan-300 text-xl font-heading">
              E
            </div>
          </div>
          <span className="text-2xl font-black font-heading tracking-wider bg-gradient-to-r from-white via-violet-200 to-cyan-300 bg-clip-text text-transparent">
            EKRIDA
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-300 hover:text-white hover:bg-slate-800/60 transition-all"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="px-6 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white shadow-lg shadow-violet-600/30 hover:shadow-cyan-500/40 transition-all transform hover:-translate-y-0.5"
          >
            Play Now
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-950/80 border border-violet-500/40 text-violet-300 text-xs font-bold uppercase tracking-widest mb-8 shadow-inner"
        >
          <Zap className="w-4 h-4 text-cyan-400" />
          <span>Next-Gen Gamified Learning Engine</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading tracking-tight max-w-4xl mx-auto leading-tight"
        >
          Level Up Your Mind With <br />
          <span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
            Interactive Games & Quizzes
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed"
        >
          Earn XP, climb global leaderboards, unlock achievements, and master complex concepts through KBC Millionaire mode, Mental Ability puzzles, and Crosswords.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/register"
            className="px-8 py-4 rounded-2xl font-bold text-base bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white shadow-xl shadow-violet-600/40 hover:shadow-cyan-500/50 transition-all transform hover:-translate-y-1 flex items-center gap-2"
          >
            <span>Start Learning For Free</span>
            <ChevronRight className="w-5 h-5" />
          </Link>
          <Link
            to="/login"
            className="px-8 py-4 rounded-2xl font-bold text-base glass-card text-slate-200 hover:text-white hover:bg-white/10 transition-all flex items-center gap-2"
          >
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            <span>Try Quick Demo</span>
          </Link>
        </motion.div>

        {/* Live Stats Ribbon */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { label: 'Active Learners', val: '10,000+' },
            { label: 'Quizzes Completed', val: '50,000+' },
            { label: 'KBC Lifelines Used', val: '25,000+' },
            { label: 'Certificates Awarded', val: '3,500+' },
          ].map((stat, i) => (
            <div key={i} className="glass-panel p-5 rounded-2xl border border-slate-800">
              <span className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-300">
                {stat.val}
              </span>
              <span className="block text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Games Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-16 border-t border-slate-800/60">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading">
            Gamified Learning Modes
          </h2>
          <p className="text-slate-400 mt-2">Pick your arena and test your intelligence</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {games.map((g, i) => {
            const Icon = g.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className="glass-panel p-6 rounded-2xl border border-slate-800/80 flex flex-col justify-between group hover:border-violet-500/50 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${g.color} p-3 text-white shadow-lg`}>
                      <Icon className="w-full h-full" />
                    </div>
                    <span className="text-[10px] font-black px-2 py-1 rounded bg-violet-950 text-cyan-400 border border-cyan-500/30">
                      {g.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {g.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{g.desc}</p>
                </div>

                <Link
                  to="/login"
                  className="mt-6 flex items-center justify-between text-xs font-bold text-violet-400 group-hover:text-cyan-300 transition-colors"
                >
                  <span>Launch Mode</span>
                  <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
