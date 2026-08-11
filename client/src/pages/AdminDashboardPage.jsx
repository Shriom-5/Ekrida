import React, { useEffect, useState } from 'react';
import {
  fetchAdminAnalytics,
  fetchAdminUsers,
  updateUserRole,
  deleteUser,
  createCategory,
  createQuiz,
  addQuestion,
  createDailyFact,
  createDailyChallenge,
} from '../services/adminService';
import { useToast } from '../context/ToastContext';
import { ShieldAlert, Users, HelpCircle, Database, Plus, Trash2, Edit, CheckCircle, Flame, Sparkles } from 'lucide-react';

export default function AdminDashboardPage() {
  const { showSuccess, showError } = useToast();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('users');

  // Form states
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [quizTitle, setQuizTitle] = useState('');
  const [quizDesc, setQuizDesc] = useState('');
  const [quizDifficulty, setQuizDifficulty] = useState('medium');
  const [quizTime, setQuizTime] = useState(300);
  const [quizXp, setQuizXp] = useState(150);

  const [qText, setQText] = useState('');
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');
  const [qOptC, setQOptC] = useState('');
  const [qOptD, setQOptD] = useState('');
  const [qCorrect, setQCorrect] = useState(0);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAdminData = async () => {
      try {
        const [aRes, uRes] = await Promise.all([fetchAdminAnalytics(), fetchAdminUsers()]);
        setStats(aRes.data.stats);
        setUsers(uRes.data.users || []);
      } catch (err) {
        showError('Admin access error');
      } finally {
        setLoading(false);
      }
    };
    loadAdminData();
  }, []);

  const handleRoleToggle = async (userId, currentRole) => {
    const newRole = currentRole === 'admin' ? 'student' : 'admin';
    try {
      await updateUserRole(userId, newRole);
      setUsers((prev) => prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u)));
      showSuccess(`User role updated to ${newRole}`);
    } catch (err) {
      showError('Failed updating user role');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await deleteUser(userId);
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      showSuccess('User deleted');
    } catch (err) {
      showError('Failed deleting user');
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      await createCategory({ name: catName, description: catDesc });
      showSuccess('Category created!');
      setCatName('');
      setCatDesc('');
    } catch (err) {
      showError('Failed creating category');
    }
  };

  const handleCreateQuiz = async (e) => {
    e.preventDefault();
    try {
      await createQuiz({
        title: quizTitle,
        description: quizDesc,
        difficulty: quizDifficulty,
        timeLimit: parseInt(quizTime),
        xpReward: parseInt(quizXp),
        category: '65f1a2b3c4d5e6f7a8b9c0d1', // default demo category
      });
      showSuccess('Quiz created!');
      setQuizTitle('');
      setQuizDesc('');
    } catch (err) {
      showError('Failed creating quiz');
    }
  };

  const handleAddQuestion = async (e) => {
    e.preventDefault();
    try {
      await addQuestion({
        text: qText,
        options: [{ id: 'a', text: qOptA }, { id: 'b', text: qOptB }, { id: 'c', text: qOptC }, { id: 'd', text: qOptD }],
        correctAnswerIndex: parseInt(qCorrect),
      });
      showSuccess('Question added to Question Bank!');
      setQText('');
      setQOptA('');
      setQOptB('');
      setQOptC('');
      setQOptD('');
    } catch (err) {
      showError('Failed adding question');
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-slate-400">Loading Admin Control Center...</div>;
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
          <ShieldAlert className="w-7 h-7 text-rose-500" />
          <span>Admin Control Center</span>
        </h1>
        <p className="text-xs text-slate-400">Manage users, quizzes, questions, daily facts, and analytics</p>
      </div>

      {/* Analytics Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <span className="text-xs text-slate-400 font-semibold uppercase">Total Users</span>
          <span className="text-2xl font-bold text-white block mt-1">{stats?.totalUsers || 0}</span>
        </div>
        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <span className="text-xs text-slate-400 font-semibold uppercase">Total Quizzes</span>
          <span className="text-2xl font-bold text-violet-400 block mt-1">{stats?.totalQuizzes || 0}</span>
        </div>
        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <span className="text-xs text-slate-400 font-semibold uppercase">Questions Bank</span>
          <span className="text-2xl font-bold text-cyan-400 block mt-1">{stats?.totalQuestions || 0}</span>
        </div>
        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <span className="text-xs text-slate-400 font-semibold uppercase">Quiz Attempts</span>
          <span className="text-2xl font-bold text-amber-400 block mt-1">{stats?.totalAttempts || 0}</span>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex border-b border-slate-800 gap-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
        {[
          { id: 'users', label: 'Manage Users' },
          { id: 'quiz', label: 'Quiz & Category Creator' },
          { id: 'question', label: 'Question Bank Builder' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3 transition-colors border-b-2 ${
              activeTab === tab.id ? 'text-white border-violet-500' : 'border-transparent hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Manage Users */}
      {activeTab === 'users' && (
        <div className="glass-panel rounded-3xl border border-slate-800 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/60 text-slate-400 text-xs font-bold uppercase tracking-wider">
                <th className="py-4 px-6">User</th>
                <th className="py-4 px-6">Role</th>
                <th className="py-4 px-6">XP / Level</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-xs font-semibold">
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-slate-800/40">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <span className="font-bold text-white block">{u.name}</span>
                        <span className="text-slate-400 font-normal">{u.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] uppercase font-bold ${
                      u.role === 'admin' ? 'bg-rose-950 text-rose-300 border border-rose-500/30' : 'bg-slate-800 text-slate-300'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-cyan-300 font-bold">
                    LVL {u.level} ({u.xp?.toLocaleString()} XP)
                  </td>
                  <td className="py-4 px-6 text-right space-x-2">
                    <button
                      onClick={() => handleRoleToggle(u._id, u.role)}
                      className="px-3 py-1 rounded bg-violet-950 text-violet-300 border border-violet-500/40 hover:bg-violet-900"
                    >
                      Toggle Role
                    </button>
                    <button
                      onClick={() => handleDeleteUser(u._id)}
                      className="px-3 py-1 rounded bg-rose-950 text-rose-300 border border-rose-500/40 hover:bg-rose-900"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: Quiz & Category Creator */}
      {activeTab === 'quiz' && (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Create Category */}
          <form onSubmit={handleCreateCategory} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="font-bold text-sm text-white uppercase tracking-wider">Create New Category</h3>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Category Name</label>
              <input
                type="text"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="e.g. Data Structures"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Description</label>
              <textarea
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                placeholder="Category description..."
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                required
              />
            </div>
            <button type="submit" className="w-full py-2.5 rounded-xl font-bold text-xs bg-violet-600 text-white">
              Create Category
            </button>
          </form>

          {/* Create Quiz */}
          <form onSubmit={handleCreateQuiz} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="font-bold text-sm text-white uppercase tracking-wider">Create New Quiz</h3>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Quiz Title</label>
              <input
                type="text"
                value={quizTitle}
                onChange={(e) => setQuizTitle(e.target.value)}
                placeholder="e.g. Advanced React Hooks"
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Quiz Description</label>
              <textarea
                value={quizDesc}
                onChange={(e) => setQuizDesc(e.target.value)}
                placeholder="Quiz description..."
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
                required
              />
            </div>
            <button type="submit" className="w-full py-2.5 rounded-xl font-bold text-xs bg-cyan-600 text-white">
              Create Quiz
            </button>
          </form>
        </div>
      )}

      {/* Tab 3: Question Bank Builder */}
      {activeTab === 'question' && (
        <form onSubmit={handleAddQuestion} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 max-w-2xl">
          <h3 className="font-bold text-sm text-white uppercase tracking-wider">Add Question to Question Bank</h3>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Question Text</label>
            <input
              type="text"
              value={qText}
              onChange={(e) => setQText(e.target.value)}
              placeholder="What does CSS stand for?"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input type="text" value={qOptA} onChange={(e) => setQOptA(e.target.value)} placeholder="Option A" className="bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white" required />
            <input type="text" value={qOptB} onChange={(e) => setQOptB(e.target.value)} placeholder="Option B" className="bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white" required />
            <input type="text" value={qOptC} onChange={(e) => setQOptC(e.target.value)} placeholder="Option C" className="bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white" required />
            <input type="text" value={qOptD} onChange={(e) => setQOptD(e.target.value)} placeholder="Option D" className="bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white" required />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Correct Option Index (0 = A, 1 = B, 2 = C, 3 = D)</label>
            <select value={qCorrect} onChange={(e) => setQCorrect(e.target.value)} className="bg-slate-900 border border-slate-700 rounded-xl p-2.5 text-xs text-white">
              <option value={0}>Option A</option>
              <option value={1}>Option B</option>
              <option value={2}>Option C</option>
              <option value={3}>Option D</option>
            </select>
          </div>
          <button type="submit" className="w-full py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-violet-600 to-cyan-500 text-white">
            Add Question
          </button>
        </form>
      )}
    </div>
  );
}
