import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ShoppingBag, Coins, Check, Sparkles } from 'lucide-react';

export default function StorePage() {
  const { user, updateUserState } = useAuth();
  const { showSuccess, showError } = useToast();

  const themes = [
    { id: 'default_neon', name: 'Cyberpunk Neon', price: 0, color: 'from-violet-600 to-cyan-400', desc: 'Original Ekrida futuristic dark theme' },
    { id: 'emerald_matrix', name: 'Emerald Matrix', price: 200, color: 'from-emerald-600 to-teal-400', desc: 'Deep green hacker matrix aesthetic' },
    { id: 'golden_legend', name: 'Golden Legend', price: 500, color: 'from-amber-500 to-rose-500', desc: 'Prestigious gold and flame highlights' },
  ];

  const handlePurchase = (theme) => {
    if (user?.themesOwned?.includes(theme.id)) {
      updateUserState({ activeTheme: theme.id });
      showSuccess(`Applied '${theme.name}' theme!`);
      return;
    }

    if ((user?.coins || 0) < theme.price) {
      showError(`Insufficient coins! Need ${theme.price} coins.`);
      return;
    }

    const updatedCoins = user.coins - theme.price;
    const updatedThemes = [...(user.themesOwned || []), theme.id];
    updateUserState({ coins: updatedCoins, themesOwned: updatedThemes, activeTheme: theme.id });
    showSuccess(`Purchased and applied '${theme.name}' theme!`);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-heading text-white flex items-center gap-2">
            <ShoppingBag className="w-7 h-7 text-amber-400" />
            <span>Theme & Cosmetics Store</span>
          </h1>
          <p className="text-xs text-slate-400">Redeem earned coins for exclusive neon UI themes</p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-950/80 border border-amber-500/30 text-amber-300 font-bold text-sm">
          <Coins className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span>{user?.coins || 0} Coins</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {themes.map((theme) => {
          const isOwned = user?.themesOwned?.includes(theme.id) || theme.price === 0;
          const isActive = user?.activeTheme === theme.id;
          return (
            <div
              key={theme.id}
              className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className={`w-full h-24 rounded-2xl bg-gradient-to-tr ${theme.color} p-4 shadow-lg mb-4 flex items-center justify-center`}>
                  <Sparkles className="w-8 h-8 text-white animate-pulse" />
                </div>
                <h3 className="font-bold text-base text-white">{theme.name}</h3>
                <p className="text-xs text-slate-400 mt-1">{theme.desc}</p>
              </div>

              <button
                onClick={() => handlePurchase(theme)}
                className={`w-full py-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${
                  isActive
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                    : isOwned
                    ? 'bg-slate-800 text-white hover:bg-slate-700'
                    : 'bg-gradient-to-r from-amber-500 to-rose-500 text-black font-extrabold hover:brightness-110'
                }`}
              >
                {isActive ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Active Theme</span>
                  </>
                ) : isOwned ? (
                  <span>Apply Theme</span>
                ) : (
                  <>
                    <Coins className="w-4 h-4 fill-black" />
                    <span>Unlock ({theme.price} Coins)</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
