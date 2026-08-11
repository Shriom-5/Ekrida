import React, { useEffect, useState } from 'react';
import { fetchLeaderboard } from '../services/userService';
import { Trophy, Crown, Flame, Zap, Coins, Shield } from 'lucide-react';

export default function LeaderboardPage() {
  const [timeframe, setTimeframe] = useState('overall');
  const [leaderboard, setLeaderboard] = useState([]);
  const [top3, setTop3] = useState([]);
  const [userRank, setUserRank] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLeaderboard = async () => {
      setLoading(true);
      try {
        const res = await fetchLeaderboard({ timeframe });
        setLeaderboard(res.data.leaderboard || []);
        setTop3(res.data.top3 || []);
        setUserRank(res.data.userRank);
      } catch (err) {
        console.error('Failed loading leaderboard:', err);
      } finally {
        setLoading(false);
      }
    };
    loadLeaderboard();
  }, [timeframe]);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
            <Trophy className="w-7 h-7 text-amber-400" />
            <span>Global Hall of Fame</span>
          </h1>
          <p className="text-xs text-slate-400">Compete with top scholars worldwide for glory and rewards</p>
        </div>

        {/* Timeframe selector */}
        <div className="flex bg-slate-900 p-1 rounded-2xl border border-slate-800 text-xs font-bold">
          {['daily', 'weekly', 'monthly', 'overall'].map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-4 py-2 rounded-xl uppercase tracking-wider transition-all ${
                timeframe === tf ? 'bg-violet-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium Display */}
      {top3.length > 0 && (
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto items-end pt-6">
          {/* 2nd Place */}
          {top3[1] && (
            <div className="glass-panel p-4 rounded-3xl border border-slate-700 text-center space-y-2 order-1">
              <div className="relative inline-block">
                <img
                  src={top3[1].avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'}
                  alt={top3[1].name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-slate-400 mx-auto"
                />
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-black px-2 py-0.5 rounded-full bg-slate-700 text-white">
                  #2
                </span>
              </div>
              <h4 className="font-bold text-xs text-white truncate">{top3[1].name}</h4>
              <span className="block text-[11px] text-cyan-300 font-extrabold">{top3[1].xp?.toLocaleString()} XP</span>
            </div>
          )}

          {/* 1st Place Gold Crown */}
          {top3[0] && (
            <div className="glass-panel p-6 rounded-3xl border border-amber-500/50 bg-amber-950/20 text-center space-y-2 order-2 -translate-y-4 shadow-2xl">
              <div className="relative inline-block">
                <Crown className="w-6 h-6 text-amber-400 absolute -top-5 left-1/2 -translate-x-1/2 animate-bounce" />
                <img
                  src={top3[0].avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                  alt={top3[0].name}
                  className="w-20 h-20 rounded-full object-cover ring-4 ring-amber-400 mx-auto shadow-amber-500/50 shadow-lg"
                />
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs font-black px-2.5 py-0.5 rounded-full bg-amber-500 text-black">
                  #1
                </span>
              </div>
              <h4 className="font-bold text-sm text-white truncate">{top3[0].name}</h4>
              <span className="block text-xs text-amber-300 font-black">{top3[0].xp?.toLocaleString()} XP</span>
            </div>
          )}

          {/* 3rd Place */}
          {top3[2] && (
            <div className="glass-panel p-4 rounded-3xl border border-slate-800 text-center space-y-2 order-3">
              <div className="relative inline-block">
                <img
                  src={top3[2].avatar || 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&q=80'}
                  alt={top3[2].name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-amber-700 mx-auto"
                />
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-900 text-amber-200">
                  #3
                </span>
              </div>
              <h4 className="font-bold text-xs text-white truncate">{top3[2].name}</h4>
              <span className="block text-[11px] text-cyan-300 font-extrabold">{top3[2].xp?.toLocaleString()} XP</span>
            </div>
          )}
        </div>
      )}

      {/* Leaderboard Table */}
      <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900/60 text-slate-400 text-xs font-bold uppercase tracking-wider">
              <th className="py-4 px-6">Rank</th>
              <th className="py-4 px-6">Learner</th>
              <th className="py-4 px-6 text-center">Level</th>
              <th className="py-4 px-6 text-center">Streak</th>
              <th className="py-4 px-6 text-right">Total XP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-sm">
            {leaderboard.map((item) => (
              <tr
                key={item._id}
                className={`hover:bg-slate-800/40 transition-colors ${
                  userRank && userRank._id === item._id ? 'bg-violet-950/40 border-l-4 border-violet-500' : ''
                }`}
              >
                <td className="py-4 px-6 font-mono font-bold text-slate-300">
                  #{item.rank}
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                      alt={item.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="font-bold text-white">{item.name}</span>
                  </div>
                </td>
                <td className="py-4 px-6 text-center">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-violet-950 text-violet-300 border border-violet-500/30">
                    LVL {item.level}
                  </span>
                </td>
                <td className="py-4 px-6 text-center font-bold text-rose-400">
                  🔥 {item.streak || 1}d
                </td>
                <td className="py-4 px-6 text-right font-extrabold text-cyan-300">
                  {item.xp?.toLocaleString()} XP
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
