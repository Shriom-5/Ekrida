import React, { useEffect, useState } from 'react';
import { fetchMemoryGame, submitGameResult } from '../services/gameService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Sparkles, RotateCcw, CheckCircle2, Trophy } from 'lucide-react';

export default function MemoryGamePage() {
  const { updateUserState } = useAuth();
  const { showSuccess, showError } = useToast();

  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadGame = async () => {
      try {
        const res = await fetchMemoryGame();
        // Shuffle cards
        const shuffled = [...res.data.cards].sort(() => 0.5 - Math.random());
        setCards(shuffled);
      } catch (err) {
        showError('Failed loading Memory game cards');
      } finally {
        setLoading(false);
      }
    };
    loadGame();
  }, []);

  const handleCardClick = (idx) => {
    if (flipped.length === 2 || flipped.includes(idx) || matched.includes(cards[idx].id)) return;

    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const card1 = cards[nextFlipped[0]];
      const card2 = cards[nextFlipped[1]];

      if (card1.pairId === card2.pairId) {
        setMatched((prev) => [...prev, card1.id, card2.id]);
        setFlipped([]);

        if (matched.length + 2 === cards.length) {
          handleWin();
        }
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  const handleWin = async () => {
    const res = await submitGameResult({ gameType: 'memory', score: 100, timeSpent: moves * 2 });
    showSuccess('🎉 Memory Card Deck Cleared! +120 XP');
    if (res.data.reward?.user) {
      updateUserState(res.data.reward.user);
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-slate-400">Loading Memory Cards Deck...</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
            <Sparkles className="w-7 h-7 text-emerald-400" />
            <span>3D Memory Card Match</span>
          </h1>
          <p className="text-xs text-slate-400">Match terms with their correct definitions</p>
        </div>
        <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300">
          Moves: <span className="text-cyan-400">{moves}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {cards.map((card, idx) => {
          const isFlipped = flipped.includes(idx) || matched.includes(card.id);
          return (
            <button
              key={idx}
              onClick={() => handleCardClick(idx)}
              className={`h-32 rounded-2xl border p-4 text-center font-bold text-xs transition-all flex flex-col items-center justify-center ${
                isFlipped
                  ? 'bg-gradient-to-br from-violet-900 to-cyan-950 border-cyan-400 text-white scale-105 shadow-xl'
                  : 'bg-slate-900 border-slate-800 text-slate-600 hover:border-slate-700'
              }`}
            >
              {isFlipped ? (
                <span className="leading-tight">{card.content}</span>
              ) : (
                <span className="text-2xl">❓</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
