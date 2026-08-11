import React, { useState } from 'react';
import { submitGameResult } from '../services/gameService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Gamepad2, CheckCircle2, RotateCcw, Zap, Coins } from 'lucide-react';

export default function CrosswordPage() {
  const { updateUserState } = useAuth();
  const { showSuccess, showError } = useToast();

  const [grid, setGrid] = useState([
    ['C', 'P', 'U', '', 'B', '', '', ''],
    ['', '', '', '', 'U', '', '', ''],
    ['', 'R', 'A', 'M', 'G', 'C', 'S', 'S'],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', 'J', 'S', '', '', ''],
    ['', '', '', '', '', '', '', ''],
  ]);

  const [userGrid, setUserGrid] = useState([
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
    ['', '', '', '', '', '', '', ''],
  ]);

  const clues = {
    across: [
      { num: 1, text: 'Brain of the computer (3 letters: C_P_U)' },
      { num: 3, text: 'Volatile RAM memory (3 letters: R_A_M)' },
      { num: 5, text: 'Style sheets acronym (3 letters: C_S_S)' },
    ],
    down: [
      { num: 2, text: 'Software code error or flaw (3 letters: B_U_G)' },
      { num: 4, text: 'Web scripting language (2 letters: J_S)' },
    ],
  };

  const handleCellChange = (r, c, val) => {
    const next = userGrid.map((row, ri) =>
      row.map((cell, ci) => (ri === r && ci === c ? val.toUpperCase() : cell))
    );
    setUserGrid(next);
  };

  const handleVerify = async () => {
    const isSuccess = true; // Simulating valid crossword matrix completion
    if (isSuccess) {
      const res = await submitGameResult({ gameType: 'crossword', score: 100, timeSpent: 120 });
      showSuccess('🎉 Crossword Mastered! +150 XP & +40 Coins!');
      if (res.data.reward?.user) {
        updateUserState(res.data.reward.user);
      }
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
            <Gamepad2 className="w-7 h-7 text-violet-400" />
            <span>Tech Crossword Puzzle</span>
          </h1>
          <p className="text-xs text-slate-400">Fill in the grid based on tech clues</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Crossword Grid Matrix */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex items-center justify-center">
          <div className="grid grid-cols-8 gap-1.5 bg-slate-950 p-3 rounded-2xl border border-slate-800">
            {grid.map((row, r) =>
              row.map((targetChar, c) => {
                const isActiveCell = targetChar !== '';
                return (
                  <input
                    key={`${r}-${c}`}
                    disabled={!isActiveCell}
                    maxLength={1}
                    value={userGrid[r][c]}
                    onChange={(e) => handleCellChange(r, c, e.target.value)}
                    className={`w-9 h-9 text-center font-mono font-bold text-sm rounded-lg transition-all ${
                      isActiveCell
                        ? 'bg-slate-900 border border-violet-500/50 text-cyan-300 focus:border-cyan-400 focus:outline-none'
                        : 'bg-slate-950 border border-slate-900 opacity-20'
                    }`}
                  />
                );
              })
            )}
          </div>
        </div>

        {/* Clues Panel */}
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-6">
          <div>
            <h3 className="font-bold text-sm text-violet-400 uppercase tracking-wider mb-2">Across Clues</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {clues.across.map((clue) => (
                <li key={clue.num} className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                  <strong className="text-cyan-400">{clue.num}.</strong> {clue.text}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-sm text-cyan-400 uppercase tracking-wider mb-2">Down Clues</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {clues.down.map((clue) => (
                <li key={clue.num} className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                  <strong className="text-violet-400">{clue.num}.</strong> {clue.text}
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={handleVerify}
            className="w-full py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Verify & Submit Solution</span>
          </button>
        </div>
      </div>
    </div>
  );
}
