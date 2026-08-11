import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateUserProfile, uploadAvatarImage, updateUserPassword, fetchAchievements } from '../services/userService';
import { useToast } from '../context/ToastContext';
import { User, Award, Trophy, Lock, Upload, Edit, Zap, Flame, Shield, CheckCircle } from 'lucide-react';

export default function ProfilePage() {
  const { user, updateUserState } = useAuth();
  const { showSuccess, showError } = useToast();
  const [activeTab, setActiveTab] = useState('overview');
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [allBadges, setAllBadges] = useState([]);
  const [allAchievements, setAllAchievements] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadAchievements = async () => {
      try {
        const res = await fetchAchievements();
        setAllBadges(res.data.allBadges || []);
        setAllAchievements(res.data.allAchievements || []);
      } catch (err) {
        console.error('Failed loading achievements:', err);
      }
    };
    loadAchievements();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateUserProfile({ name, bio });
      updateUserState(res.data.user);
      showSuccess('Profile updated successfully');
    } catch (err) {
      showError(err.response?.data?.message || 'Failed updating profile');
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateUserPassword({ currentPassword, newPassword });
      showSuccess('Password updated successfully');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      showError(err.response?.data?.message || 'Failed updating password');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Profile Header Banner */}
      <div className="relative glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center gap-6">
        <img
          src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'}
          alt={user?.name}
          className="w-24 h-24 rounded-full object-cover ring-4 ring-violet-500/50 shadow-xl"
        />
        <div className="text-center md:text-left space-y-1.5 flex-1">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <h1 className="text-2xl font-bold font-heading text-white">{user?.name}</h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-950 text-violet-300 border border-violet-500/30">
              Level {user?.level} Scholar
            </span>
          </div>
          <p className="text-xs text-slate-400">{user?.email}</p>
          <p className="text-xs text-slate-300 italic">{user?.bio || 'Eager learner on Ekrida!'}</p>
        </div>

        <div className="flex gap-3">
          <div className="text-center p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
            <span className="block text-xs text-slate-400 font-semibold uppercase">Total XP</span>
            <span className="text-lg font-bold text-violet-400">{user?.xp?.toLocaleString()}</span>
          </div>
          <div className="text-center p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
            <span className="block text-xs text-slate-400 font-semibold uppercase">Streak</span>
            <span className="text-lg font-bold text-rose-400">{user?.streak?.currentStreak || 1} d</span>
          </div>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-slate-800 gap-4 text-sm font-semibold text-slate-400">
        {[
          { id: 'overview', label: 'Overview & Badges', icon: Award },
          { id: 'edit', label: 'Edit Profile', icon: Edit },
          { id: 'password', label: 'Security', icon: Lock },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 flex items-center gap-2 transition-colors relative ${
                activeTab === tab.id ? 'text-white border-b-2 border-violet-500' : 'hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Overview & Badges */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white mb-3">Badges Showcase</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {allBadges.map((badge) => {
                const isOwned = user?.badges?.some((b) => (b._id || b) === badge._id);
                return (
                  <div
                    key={badge._id}
                    className={`p-4 rounded-2xl border text-center transition-all ${
                      isOwned
                        ? 'glass-panel border-amber-500/40 bg-amber-950/20'
                        : 'bg-slate-900/40 border-slate-800 opacity-40 grayscale'
                    }`}
                  >
                    <div className="w-10 h-10 mx-auto rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400 mb-2">
                      <Award className="w-6 h-6" />
                    </div>
                    <h4 className="text-xs font-bold text-white">{badge.name}</h4>
                    <span className="block text-[10px] text-slate-400 mt-1">{badge.requirement}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Edit Profile */}
      {activeTab === 'edit' && (
        <form onSubmit={handleUpdateProfile} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 max-w-lg">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-sm text-white focus:border-violet-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Bio
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-sm text-white focus:border-violet-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl font-bold text-sm bg-violet-600 hover:bg-violet-500 text-white shadow-lg transition-all"
          >
            {saving ? 'Saving...' : 'Save Profile Updates'}
          </button>
        </form>
      )}

      {/* Tab 3: Security Password */}
      {activeTab === 'password' && (
        <form onSubmit={handleChangePassword} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 max-w-lg">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              Current Password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-sm text-white focus:border-violet-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-sm text-white focus:border-violet-500 focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 rounded-xl font-bold text-sm bg-violet-600 hover:bg-violet-500 text-white shadow-lg transition-all"
          >
            {saving ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      )}
    </div>
  );
}
