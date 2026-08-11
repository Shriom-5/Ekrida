import React, { useEffect, useState } from 'react';
import { fetchDailyFact, fetchDailyChallenges, claimChallengeReward } from '../services/userService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Flame, Sparkles, CheckCircle2, Zap, Coins, Clock } from 'lucide-react';

export default function DailyContentPage() {
  const { user, updateUserState } = useAuth();
  const { showSuccess, showError } = useToast();
  const [fact, setFact] = useState(null);
  const [challenges, setChallenges] = useState([]);

  useEffect(() => {
    const loadContent = async () => {
      try {
        const [fRes, cRes] = await Promise.all([fetchDailyFact(), fetchDailyChallenges()]);
        setFact(fRes.data.fact);
        setChallenges(cRes.data.challenges);
      } catch (err) {
        console.error('Failed loading daily content:', err);
      }
    };
    loadContent();
  }, []);

  const handleClaim = async (id) => {
    try {
      const res = await claimChallengeReward(id);
      showSuccess(res.message);
      if (res.data.reward?.user) {
        updateUserState(res.data.reward.user);
      }
    } catch (err) {
      showError(err.response?.data?.message || 'Could not claim reward');
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
          <Flame className="w-7 h-7 text-rose-500 fill-rose-500" />
          <span>Daily Quests & Knowledge Sparks</span>
        </h1>
        <p className="text-xs text-slate-400">Complete tasks daily to multiply your streak multiplier</p>
      </div>

      {/* Streak 7-Day Tracker */}
      <div className="glass-panel p-6 rounded-3xl border border-rose-500/30 bg-gradient-to-r from-rose-950/20 to-violet-950/20 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-sm text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-rose-500 fill-rose-500" />
            <span>Active Login Streak: {user?.streak?.currentStreak || 1} Days</span>
          </h3>
          <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">
            Highest: {user?.streak?.highestStreak || 1} Days
          </span>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center pt-2">
          {[1, 2, 3, 4, 5, 6, 7].map((day) => {
            const isReached = (user?.streak?.currentStreak || 1) >= day;
            return (
              <div
                key={day}
                className={`p-3 rounded-2xl border transition-all ${
                  isReached
                    ? 'bg-rose-950/80 border-rose-500 text-rose-200 shadow-lg shadow-rose-950/50'
                    : 'bg-slate-900 border-slate-800 text-slate-600 opacity-40'
                }`}
              >
                <Flame className={`w-5 h-5 mx-auto mb-1 ${isReached ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span className="block text-[10px] font-bold uppercase">Day {day}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fact of the Day */}
      {fact && (
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-500/30 space-y-3 bg-gradient-to-b from-cyan-950/20 to-transparent">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Fact of the Day ({fact.date})</span>
          </div>
          <h2 className="text-xl font-bold text-white">{fact.title}</h2>
          <p className="text-xs text-slate-300 leading-relaxed">{fact.content}</p>
        </div>
      )}

      {/* Daily Challenges */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-sm text-white uppercase tracking-wider">Available Daily Quests</h3>
        <div className="space-y-3">
          {challenges.map((c) => (
            <div key={c._id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-4">
              <div>
                <h4 className="font-bold text-sm text-white">{c.title}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{c.description}</p>
                <div className="flex items-center gap-3 mt-2 text-xs font-bold">
                  <span className="text-violet-400">+{c.xpReward} XP</span>
                  <span className="text-amber-400">+{c.coinReward} Coins</span>
                </div>
              </div>

              <button
                onClick={() => handleClaim(c._id)}
                className="px-5 py-2.5 rounded-xl font-bold text-xs bg-violet-600/30 hover:bg-violet-600 text-violet-200 border border-violet-500/40 transition-all shrink-0 flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Claim</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
