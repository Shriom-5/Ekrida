import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Gamepad2,
  Trophy,
  Brain,
  Zap,
  Coins,
  Flame,
  User as UserIcon,
  LogOut,
  Menu,
  X,
  LayoutDashboard,
  HelpCircle,
  Award,
  ShoppingBag,
  FileCheck,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';

export default function StudentLayout() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Quizzes', path: '/quizzes', icon: HelpCircle },
    { label: 'KBC Mode', path: '/games/kbc', icon: Trophy, badge: 'HOT' },
    { label: 'Mental Ability', path: '/games/mental-ability', icon: Brain },
    { label: 'Crossword', path: '/games/crossword', icon: Gamepad2 },
    { label: 'Memory Game', path: '/games/memory', icon: Sparkles },
    { label: 'Drag & Drop', path: '/games/drag-drop', icon: Gamepad2 },
    { label: 'Leaderboard', path: '/leaderboard', icon: Trophy },
    { label: 'Daily Facts & Tasks', path: '/daily', icon: Flame },
    { label: 'Themes & Store', path: '/store', icon: ShoppingBag },
    { label: 'Certificates', path: '/certificates', icon: FileCheck },
    { label: 'Profile', path: '/profile', icon: UserIcon },
  ];

  if (isAdmin) {
    navItems.push({ label: 'Admin Control', path: '/admin', icon: ShieldAlert, badge: 'ADMIN' });
  }

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-[#0C1222]/90 backdrop-blur-md border-b border-slate-800/80 px-4 lg:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-xl"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <Link to="/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-400 p-[2px] shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#090D16] rounded-[10px] flex items-center justify-center font-extrabold text-transparent bg-clip-text bg-gradient-to-tr from-violet-400 to-cyan-300 text-xl font-heading">
                E
              </div>
            </div>
            <div>
              <span className="text-xl font-black font-heading tracking-wider bg-gradient-to-r from-white via-violet-200 to-cyan-300 bg-clip-text text-transparent">
                EKRIDA
              </span>
              <span className="block text-[10px] text-cyan-400 font-semibold tracking-widest uppercase">
                Gamified Learn
              </span>
            </div>
          </Link>
        </div>

        {/* User XP / Level Header Bar */}
        {user ? (
          <div className="flex items-center gap-3 lg:gap-6">
            {/* Level Badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-950/60 border border-violet-500/30 text-violet-300 text-xs font-bold shadow-inner">
              <Zap className="w-4 h-4 text-violet-400 fill-violet-400" />
              <span>LVL {user.level}</span>
            </div>

            {/* XP Counter */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-bold">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>{user.xp.toLocaleString()} XP</span>
            </div>

            {/* Coins Counter */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-950/60 border border-amber-500/30 text-amber-300 text-xs font-bold">
              <Coins className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>{user.coins}</span>
            </div>

            {/* Streak Counter */}
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-950/60 border border-rose-500/30 text-rose-300 text-xs font-bold animate-pulse">
              <Flame className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span>{user.streak?.currentStreak || 1} DAYS</span>
            </div>

            {/* User Profile Avatar */}
            <Link to="/profile" className="flex items-center gap-2 pl-2 border-l border-slate-800">
              <img
                src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                alt={user.name}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-violet-500/50 hover:ring-cyan-400 transition-all"
              />
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 text-sm font-semibold bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white rounded-xl shadow-lg shadow-violet-500/25 transition-all"
            >
              Get Started
            </Link>
          </div>
        )}
      </header>

      {/* Main Body */}
      <div className="flex-1 flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 bg-[#0C1222]/60 border-r border-slate-800/80 p-4 shrink-0">
          <nav className="space-y-1.5 sticky top-20">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-violet-600/30 to-cyan-500/20 text-white border border-violet-500/40 shadow-lg shadow-violet-900/20'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-gradient-to-r from-amber-500 to-rose-500 text-white uppercase tracking-wider">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}

            {user && (
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-950/30 transition-all mt-6"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            )}
          </nav>
        </aside>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <div className="relative w-72 bg-[#0C1222] h-full p-5 border-r border-slate-800 z-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-lg font-bold text-white">Navigation</span>
                  <button onClick={() => setMobileOpen(false)} className="p-1 text-slate-400 hover:text-white">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <nav className="space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                          isActive
                            ? 'bg-violet-600/30 text-white border border-violet-500/40'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="w-5 h-5" />
                          <span>{item.label}</span>
                        </div>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {user && (
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    handleLogout();
                  }}
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-950/30"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Page Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#0C1222]/40 py-6 text-center text-xs text-slate-500">
        <p>© 2026 Ekrida Gamified Learning Platform. Empowering minds through play.</p>
      </footer>
    </div>
  );
}
