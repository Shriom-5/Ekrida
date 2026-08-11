import React, { useEffect, useState } from 'react';
import { fetchMentalAbility, submitGameResult } from '../services/gameService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Brain, CheckCircle2, HelpCircle, ArrowRight, Zap, Coins, Sparkles } from 'lucide-react';

export default function MentalAbilityPage() {
  const { updateUserState } = useAuth();
  const { showSuccess, showError } = useToast();

  const [category, setCategory] = useState('Number Series');
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAns, setSelectedAns] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [loading, setLoading] = useState(true);

  const categories = [
    'Number Series',
    'Logical Reasoning',
    'Coding-Decoding',
    'Blood Relations',
    'Direction Sense',
    'Puzzle Questions',
  ];

  useEffect(() => {
    const loadQuestions = async () => {
      setLoading(true);
      try {
        const res = await fetchMentalAbility(category);
        setQuestions(res.data.questions || []);
        setCurrentIdx(0);
        setSelectedAns(null);
        setShowExplanation(false);
      } catch (err) {
        showError('Failed loading Mental Ability questions');
      } finally {
        setLoading(false);
      }
    };
    loadQuestions();
  }, [category]);

  const handleSelect = (idx) => {
    setSelectedAns(idx);
    setShowExplanation(true);
  };

  const handleCompleteSuite = async () => {
    try {
      const res = await submitGameResult({ gameType: 'mental_ability', score: 100, timeSpent: 60 });
      showSuccess('🧩 Mental Ability Suite Complete! +140 XP');
      if (res.data.reward?.user) {
        updateUserState(res.data.reward.user);
      }
    } catch (err) {
      showError('Failed submitting puzzle result');
    }
  };

  const currentQ = questions[currentIdx] || {
    text: 'What comes next in the series: 3, 9, 27, 81, ?',
    options: [{ id: 'a', text: '162' }, { id: 'b', text: '243' }, { id: 'c', text: '324' }, { id: 'd', text: '729' }],
    correctAnswerIndex: 1,
    explanation: 'Each number is multiplied by 3 (81 * 3 = 243).',
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
            <Brain className="w-7 h-7 text-cyan-400" />
            <span>Mental Ability & Logic Suite</span>
          </h1>
          <p className="text-xs text-slate-400">Sharp IQ training for competitive problem solvers</p>
        </div>
      </div>

      {/* Subcategories Tabs */}
      <div className="flex flex-wrap gap-2 pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              category === cat ? 'bg-cyan-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Question Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
          <span>{category} • Puzzle {currentIdx + 1}</span>
          <span className="text-cyan-400 font-bold">+140 XP Reward</span>
        </div>

        <h2 className="text-xl font-bold text-white leading-relaxed">{currentQ.text}</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {currentQ.options?.map((opt, idx) => {
            const isSelected = selectedAns === idx;
            const isCorrect = idx === (currentQ.correctAnswerIndex ?? 1);
            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                className={`p-4 rounded-2xl border font-bold text-sm text-left transition-all flex items-center justify-between ${
                  showExplanation
                    ? isCorrect
                      ? 'bg-emerald-950/80 border-emerald-500 text-emerald-200'
                      : isSelected
                      ? 'bg-rose-950/80 border-rose-500 text-rose-200'
                      : 'bg-slate-900/40 border-slate-800 text-slate-500'
                    : isSelected
                    ? 'bg-cyan-600/30 border-cyan-500 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <span>{opt.text}</span>
                <span className="text-xs font-mono opacity-50">{String.fromCharCode(65 + idx)}</span>
              </button>
            );
          })}
        </div>

        {/* Explanation Card */}
        {showExplanation && (
          <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 space-y-2">
            <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider block">
              💡 Solution Explanation
            </span>
            <p className="text-xs text-slate-200 leading-relaxed">{currentQ.explanation}</p>
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <button
            onClick={() => {
              if (currentIdx < questions.length - 1) {
                setCurrentIdx((prev) => prev + 1);
                setSelectedAns(null);
                setShowExplanation(false);
              } else {
                handleCompleteSuite();
              }
            }}
            className="ml-auto px-6 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg flex items-center gap-1.5"
          >
            <span>Next Puzzle</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
