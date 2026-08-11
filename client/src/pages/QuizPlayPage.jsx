import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { startQuizSession, submitQuizAttempt } from '../services/quizService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Clock, HelpCircle, CheckCircle2, XCircle, Zap, Coins, Trophy, ArrowRight, RotateCcw } from 'lucide-react';

export default function QuizPlayPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateUserState } = useAuth();
  const { showSuccess, showError } = useToast();

  const [session, setSession] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initQuiz = async () => {
      try {
        const res = await startQuizSession(id);
        setSession(res.data);
        setTimeLeft(res.data.timeLimit || 300);
      } catch (err) {
        showError('Failed starting quiz session');
        navigate('/quizzes');
      } finally {
        setLoading(false);
      }
    };
    initQuiz();
  }, [id]);

  // Countdown timer effect
  useEffect(() => {
    if (!session || result || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [session, result, timeLeft]);

  const handleSelectOption = (qId, optionIdx) => {
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleAutoSubmit = () => {
    handleSubmit();
  };

  const handleSubmit = async () => {
    if (submitting || result) return;
    setSubmitting(true);

    const answersPayload = session.questions.map((q) => ({
      questionId: q._id,
      selectedIndex: selectedAnswers[q._id] !== undefined ? selectedAnswers[q._id] : -1,
    }));

    try {
      const res = await submitQuizAttempt({
        quizId: session.quizId,
        answers: answersPayload,
        timeSpent: (session.timeLimit || 300) - timeLeft,
      });

      setResult(res.data);

      if (res.data.rewards?.user) {
        updateUserState(res.data.rewards.user);
      }

      if (res.data.attempt?.passed) {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        showSuccess('🎉 Quiz Passed! Rewards added to your profile!');
      } else {
        showError('Quiz completed. Keep practicing to pass!');
      }
    } catch (err) {
      showError('Error submitting quiz attempt');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-slate-400">Loading Quiz Environment...</div>;
  }

  const currentQ = session.questions[currentIdx];
  const formatTime = (sec) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Quiz Screen vs Result View */}
      {!result ? (
        <div className="space-y-6">
          {/* Header Bar: Title, Stepper, Timer */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-white text-base">{session.title}</h2>
              <span className="text-xs text-slate-400">
                Question {currentIdx + 1} of {session.questions.length}
              </span>
            </div>

            {/* Circular / Styled Countdown Timer */}
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-700 text-cyan-300 font-mono text-sm font-bold">
              <Clock className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>{formatTime(timeLeft)}</span>
            </div>
          </div>

          {/* Stepper Progress Line */}
          <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all"
              style={{ width: `${((currentIdx + 1) / session.questions.length) * 100}%` }}
            />
          </div>

          {/* Question Card */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
            <h3 className="text-lg sm:text-xl font-bold text-white leading-relaxed">
              {currentQ.text}
            </h3>

            {/* Options */}
            <div className="space-y-3">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedAnswers[currentQ._id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(currentQ._id, idx)}
                    className={`w-full p-4 rounded-2xl text-left font-medium text-sm transition-all border flex items-center justify-between ${
                      isSelected
                        ? 'bg-violet-600/30 border-violet-500 text-white shadow-lg shadow-violet-900/30'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                    }`}
                  >
                    <span>{opt.text}</span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs font-bold ${
                        isSelected ? 'border-cyan-400 bg-cyan-400 text-black' : 'border-slate-600'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Hint Toggle */}
            {currentQ.hint && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setShowHint(!showHint)}
                  className="text-xs font-bold text-violet-400 hover:underline flex items-center gap-1"
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                </button>
                {showHint && (
                  <div className="mt-2 p-3 rounded-xl bg-violet-950/40 border border-violet-500/30 text-xs text-violet-200">
                    💡 <strong>Hint:</strong> {currentQ.hint}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Stepper Navigation Controls */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
              disabled={currentIdx === 0}
              className="px-5 py-2.5 rounded-xl font-bold text-xs bg-slate-900 text-slate-400 hover:text-white disabled:opacity-30"
            >
              Previous
            </button>

            {currentIdx < session.questions.length - 1 ? (
              <button
                onClick={() => setCurrentIdx((prev) => prev + 1)}
                className="px-6 py-2.5 rounded-xl font-bold text-xs bg-violet-600 hover:bg-violet-500 text-white shadow-lg flex items-center gap-1.5"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="px-8 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white shadow-xl shadow-emerald-600/30 transition-all"
              >
                {submitting ? 'Submitting...' : 'Finish & Submit Quiz'}
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Result Summary Screen */
        <div className="glass-panel p-8 rounded-3xl border border-slate-800 text-center space-y-6">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-violet-600 to-cyan-400 p-4 text-white shadow-2xl">
            <Trophy className="w-full h-full" />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">Quiz Challenge Complete!</h2>
            <p className="text-sm text-slate-400 mt-1">
              You scored <strong className="text-cyan-400">{result.attempt.percentage}%</strong> ({result.attempt.correctAnswers}/{result.attempt.totalQuestions} Correct)
            </p>
          </div>

          {/* Reward Badges */}
          <div className="flex items-center justify-center gap-4 py-4 border-y border-slate-800">
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-violet-950/60 border border-violet-500/30 text-violet-300 font-bold text-sm">
              <Zap className="w-4 h-4 text-violet-400 fill-violet-400" />
              <span>+{result.attempt.xpEarned} XP</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-950/60 border border-amber-500/30 text-amber-300 font-bold text-sm">
              <Coins className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>+{result.attempt.coinsEarned} Coins</span>
            </div>
          </div>

          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={() => navigate('/quizzes')}
              className="px-6 py-3 rounded-xl font-bold text-xs bg-slate-900 hover:bg-slate-800 text-white border border-slate-700"
            >
              Back to Arena
            </button>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-xl font-bold text-xs bg-violet-600 hover:bg-violet-500 text-white shadow-lg flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Try Again</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
