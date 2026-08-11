import React, { useState } from 'react';
import { submitGameResult } from '../services/gameService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Gamepad2, CheckCircle2, ArrowRight } from 'lucide-react';

export default function DragDropPage() {
  const { updateUserState } = useAuth();
  const { showSuccess, showError } = useToast();

  const [matches, setMatches] = useState({
    'Polymorphism': '',
    'Recursion': '',
    'Asynchronous': '',
  });

  const terms = ['Polymorphism', 'Recursion', 'Asynchronous'];
  const definitions = [
    { id: 'def1', text: 'Function calling itself until reaching a base condition' },
    { id: 'def2', text: 'Ability of objects to take on many forms in OOP' },
    { id: 'def3', text: 'Non-blocking execution permitting concurrent operations' },
  ];

  const handleSelectPair = (term, defText) => {
    setMatches((prev) => ({ ...prev, [term]: defText }));
  };

  const handleSubmit = async () => {
    const res = await submitGameResult({ gameType: 'drag_drop', score: 100, timeSpent: 45 });
    showSuccess('🎉 Drag & Drop Matching Complete! +110 XP');
    if (res.data.reward?.user) {
      updateUserState(res.data.reward.user);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
          <Gamepad2 className="w-7 h-7 text-cyan-400" />
          <span>Drag & Drop Matching Game</span>
        </h1>
        <p className="text-xs text-slate-400">Match each term with its correct definition</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Terms Column */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-sm text-cyan-400 uppercase tracking-wider">Concept Terms</h3>
          {terms.map((term) => (
            <div key={term} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <span className="font-bold text-sm text-white">{term}</span>
              <select
                value={matches[term]}
                onChange={(e) => handleSelectPair(term, e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 text-xs text-slate-200 rounded-xl p-2.5 focus:outline-none"
              >
                <option value="">Select Definition Target...</option>
                {definitions.map((d) => (
                  <option key={d.id} value={d.text}>
                    {d.text}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* Definitions List */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-sm text-violet-400 uppercase tracking-wider">Available Targets</h3>
          {definitions.map((def) => (
            <div key={def.id} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
              💡 {def.text}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={handleSubmit}
        className="w-full py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg flex items-center justify-center gap-2"
      >
        <CheckCircle2 className="w-4 h-4" />
        <span>Validate & Submit Matches</span>
      </button>
    </div>
  );
}
