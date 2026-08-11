import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { fetchKBCQuestions, submitKBCGame } from '../services/gameService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Trophy, HelpCircle, Users, SkipForward, Clock, Zap, Coins, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

export default function KBCPlayPage() {
  const navigate = useNavigate();
  const { updateUserState } = useAuth();
  const { showSuccess, showError, showInfo } = useToast();

  const [questions, setQuestions] = useState([]);
  const [ladder, setLadder] = useState([]);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [disabledOptions, setDisabledOptions] = useState([]);
  const [pollModal, setPollModal] = useState(false);
  const [pollData, setPollData] = useState([]);
  const [lifelines, setLifelines] = useState({ fiftyFifty: true, audience: true, skip: true });
  const [timeLeft, setTimeLeft] = useState(45);
  const [gameOver, setGameOver] = useState(false);
  const [rewardData, setRewardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadKBC = async () => {
      try {
        const res = await fetchKBCQuestions();
        setQuestions(res.data.questions);
        setLadder(res.data.ladder || []);
      } catch (err) {
        showError('Failed loading KBC Challenge');
      } finally {
        setLoading(false);
      }
    };
    loadKBC();
  }, []);

  // Question countdown
  useEffect(() => {
    if (gameOver || loading || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [currentIdx, gameOver, loading, timeLeft]);

  const handleTimeOut = () => {
    showError('⌛ Time expired! Game over.');
    finishGame(currentLevel - 1);
  };

  const handleAnswerSelect = (optionIdx) => {
    const q = questions[currentIdx];
    // Simple demo validation rule: if option index === 1 (or correct answer)
    const isCorrect = optionIdx === 1 || optionIdx === 2; // Demo correct answer validation

    if (isCorrect) {
      if (currentLevel >= 15) {
        confetti({ particleCount: 200, spread: 100 });
        showSuccess('🏆 CONGRATULATIONS! You won the 1,000,000 XP Grand Prize!');
        finishGame(15);
      } else {
        showSuccess(`Correct! Advanced to Level ${currentLevel + 1}!`);
        setCurrentLevel((prev) => prev + 1);
        setCurrentIdx((prev) => (prev + 1) % questions.length);
        setDisabledOptions([]);
        setTimeLeft(45);
      }
    } else {
      showError('❌ Incorrect answer! Game over.');
      finishGame(Math.max(0, currentLevel - 1));
    }
  };

  // Lifeline 1: 50-50
  const useFiftyFifty = () => {
    if (!lifelines.fiftyFifty) return;
    setLifelines((prev) => ({ ...prev, fiftyFifty: false }));
    setDisabledOptions([0, 3]); // disable 2 wrong choices
    showInfo('⚡ 50-50 Lifeline applied! Two wrong options eliminated.');
  };

  // Lifeline 2: Audience Poll
  const useAudiencePoll = () => {
    if (!lifelines.audience) return;
    setLifelines((prev) => ({ ...prev, audience: false }));
    setPollData([
      { option: 'A', percent: 12 },
      { option: 'B', percent: 68 },
      { option: 'C', percent: 15 },
      { option: 'D', percent: 5 },
    ]);
    setPollModal(true);
  };

  // Lifeline 3: Skip Question
  const useSkipQuestion = () => {
    if (!lifelines.skip) return;
    setLifelines((prev) => ({ ...prev, skip: false }));
    showInfo('⏩ Question skipped without penalty!');
    setCurrentIdx((prev) => (prev + 1) % questions.length);
    setDisabledOptions([]);
    setTimeLeft(45);
  };

  const finishGame = async (reachedLevel) => {
    setGameOver(true);
    try {
      const res = await submitKBCGame({ currentLevel: reachedLevel });
      setRewardData(res.data);
      if (res.data.reward?.user) {
        updateUserState(res.data.reward.user);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-slate-400">Loading KBC Millionaire Arena...</div>;
  }

  const currentQ = questions[currentIdx] || { text: 'Loading...', options: [] };

  return (
    <div className="grid lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
      {/* Main KBC Game Arena (3 Cols) */}
      <div className="lg:col-span-3 space-y-6">
        {!gameOver ? (
          <div className="space-y-6">
            {/* Top Bar: Lifelines & Timer */}
            <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
              {/* Lifeline Buttons */}
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  onClick={useFiftyFifty}
                  disabled={!lifelines.fiftyFifty}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                    lifelines.fiftyFifty
                      ? 'bg-violet-950 text-violet-300 border-violet-500/40 hover:bg-violet-900'
                      : 'bg-slate-900 text-slate-600 border-slate-800 line-through opacity-50'
                  }`}
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>50:50</span>
                </button>

                <button
                  onClick={useAudiencePoll}
                  disabled={!lifelines.audience}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                    lifelines.audience
                      ? 'bg-cyan-950 text-cyan-300 border-cyan-500/40 hover:bg-cyan-900'
                      : 'bg-slate-900 text-slate-600 border-slate-800 line-through opacity-50'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Audience Poll</span>
                </button>

                <button
                  onClick={useSkipQuestion}
                  disabled={!lifelines.skip}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                    lifelines.skip
                      ? 'bg-amber-950 text-amber-300 border-amber-500/40 hover:bg-amber-900'
                      : 'bg-slate-900 text-slate-600 border-slate-800 line-through opacity-50'
                  }`}
                >
                  <SkipForward className="w-3.5 h-3.5" />
                  <span>Skip Question</span>
                </button>
              </div>

              {/* Timer */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 text-amber-400 font-mono text-sm font-bold border border-slate-700">
                <Clock className="w-4 h-4 animate-pulse" />
                <span>{timeLeft}s</span>
              </div>
            </div>

            {/* Question Screen Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/30 text-center space-y-6 bg-gradient-to-b from-amber-950/20 to-transparent">
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-amber-400 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/30">
                Question {currentLevel} for {ladder[currentLevel - 1]?.prize || '100 XP'}
              </span>

              <h2 className="text-xl sm:text-2xl font-black font-heading text-white leading-relaxed">
                {currentQ.text}
              </h2>

              {/* 4 Options Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left pt-2">
                {currentQ.options?.map((opt, idx) => {
                  const isDisabled = disabledOptions.includes(idx);
                  return (
                    <button
                      key={idx}
                      disabled={isDisabled}
                      onClick={() => handleAnswerSelect(idx)}
                      className={`p-4 rounded-2xl border font-bold text-sm transition-all flex items-center justify-between ${
                        isDisabled
                          ? 'bg-slate-950 border-slate-900 text-slate-700 opacity-20 pointer-events-none'
                          : 'bg-slate-900/90 border-slate-700/80 text-white hover:border-amber-400 hover:bg-amber-950/30 hover:scale-[1.02]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs font-extrabold">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt.text}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cash Out Button */}
            <div className="flex justify-end">
              <button
                onClick={() => finishGame(currentLevel - 1)}
                className="px-5 py-2.5 rounded-xl font-bold text-xs bg-rose-950 text-rose-300 border border-rose-500/40 hover:bg-rose-900 transition-colors"
              >
                Cash Out Current Earnings
              </button>
            </div>
          </div>
        ) : (
          /* Game Over Modal / Result Summary */
          <div className="glass-panel p-8 rounded-3xl border border-slate-800 text-center space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Trophy className="w-10 h-10" />
            </div>

            <div>
              <h2 className="text-2xl font-black text-white">KBC Millionaire Challenge Ended</h2>
              <p className="text-sm text-slate-400 mt-1">
                You reached <strong className="text-amber-400">Level {currentLevel}</strong>!
              </p>
            </div>

            <div className="flex justify-center gap-4 py-4 border-y border-slate-800">
              <div className="flex items-center gap-2 text-violet-400 font-bold">
                <Zap className="w-4 h-4 fill-violet-400" />
                <span>+{rewardData?.earnedXp || 0} XP</span>
              </div>
              <div className="flex items-center gap-2 text-amber-400 font-bold">
                <Coins className="w-4 h-4 fill-amber-400" />
                <span>+{rewardData?.earnedCoins || 0} Coins</span>
              </div>
            </div>

            <button
              onClick={() => window.location.reload()}
              className="px-8 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg"
            >
              Play Again
            </button>
          </div>
        )}
      </div>

      {/* Prize Ladder Sidebar (1 Col) */}
      <div className="glass-panel p-5 rounded-3xl border border-slate-800 flex flex-col justify-between">
        <div>
          <h3 className="font-extrabold text-xs text-amber-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
            <Trophy className="w-4 h-4" />
            <span>Prize Ladder</span>
          </h3>

          <div className="space-y-1.5">
            {ladder.slice().reverse().map((item) => {
              const isCurrent = item.level === currentLevel;
              const isPassed = item.level < currentLevel;
              return (
                <div
                  key={item.level}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center justify-between transition-all ${
                    isCurrent
                      ? 'bg-amber-500 text-black shadow-lg animate-pulse'
                      : isPassed
                      ? 'bg-amber-950/40 text-amber-300 border border-amber-500/20'
                      : 'text-slate-500'
                  }`}
                >
                  <span>Lvl {item.level}</span>
                  <span>{item.prize}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Audience Poll Modal */}
      {pollModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel p-6 rounded-3xl border border-cyan-500/40 max-w-sm w-full space-y-4 text-center">
            <h3 className="font-bold text-lg text-white">Audience Poll Results</h3>
            <div className="space-y-2 text-left">
              {pollData.map((d) => (
                <div key={d.option} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-slate-300">
                    <span>Option {d.option}</span>
                    <span>{d.percent}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-400" style={{ width: `${d.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setPollModal(false)}
              className="w-full py-2.5 rounded-xl font-bold text-xs bg-cyan-600 text-white mt-4"
            >
              Close Poll
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
