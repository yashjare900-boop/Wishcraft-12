import React, { useState, useRef, useEffect } from 'react';
import { useSupabaseAuth } from '../auth/SupabaseAuthContext';

interface MobileTopBarProps {
  onNewDesign?: () => void;
  onThemeToggle?: () => void;
  theme?: 'light' | 'dark';
}

export const MobileTopBar: React.FC<MobileTopBarProps> = ({
  onNewDesign,
  onThemeToggle,
  theme = 'light'
}) => {
  const { user, signOut } = useSupabaseAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const userName = user?.user_metadata?.full_name || 'Elena Vance';
  const userAvatar = user?.user_metadata?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80';
  const userEmail = user?.email || 'elena.vance@wishcraft.app';

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <header className="fixed top-0 inset-x-0 h-16 z-50 bg-white/80 dark:bg-[#0B0B12]/80 backdrop-blur-2xl border-b border-black/[0.08] dark:border-white/10 flex items-center justify-between px-4 select-none md:hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
      {/* Brand Mark */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-[#7C5CFF] to-[#FF8FB8] flex items-center justify-center text-white shadow-md shadow-[#7C5CFF]/30 border border-white/30">
          <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-base font-bold text-zinc-900 dark:text-white tracking-tight">WishCraft</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
          <p className="text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-bold">Creator Studio</p>
        </div>
      </div>

      {/* Avatar & Name Menu Trigger */}
      <div className="relative shrink-0" ref={menuRef}>
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex items-center gap-1.5 p-1 pr-2.5 rounded-full bg-white/70 dark:bg-zinc-800/80 hover:bg-white dark:hover:bg-zinc-700 transition-all border border-black/10 dark:border-white/15 active:scale-95 shrink-0 shadow-sm backdrop-blur-md"
          aria-expanded={isMenuOpen}
        >
          <div className="w-7 h-7 rounded-full overflow-hidden bg-primary ring-1 ring-[#7C5CFF]/40 shrink-0">
            <img src={userAvatar} alt={userName} className="w-full h-full object-cover" />
          </div>
          <span className="text-xs font-semibold text-zinc-900 dark:text-white line-clamp-1 max-w-[80px]">
            {userName.split(' ')[0]}
          </span>
          <span className="material-symbols-outlined text-[16px] text-zinc-500 dark:text-zinc-400">
            {isMenuOpen ? 'expand_less' : 'expand_more'}
          </span>
        </button>

        {/* Animated Popover Menu */}
        {isMenuOpen && (
          <div className="absolute right-0 top-12 w-64 rounded-2xl bg-white dark:bg-[#12121E] border border-black/10 dark:border-white/15 shadow-2xl p-3 z-50 backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-150">
            {/* User Profile Card */}
            <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/20 mb-2">
              <div className="flex items-center gap-2.5">
                <img src={userAvatar} alt={userName} className="w-10 h-10 rounded-full object-cover ring-2 ring-primary" />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-semibold text-on-surface truncate">{userName}</div>
                  <div className="text-[10.5px] text-on-surface-variant truncate">{userEmail}</div>
                  <span className="inline-block mt-1 px-2 py-0.2 rounded-full text-[9px] font-bold bg-primary/10 text-primary uppercase">
                    👑 Studio Pro
                  </span>
                </div>
              </div>
            </div>

            {/* Menu Options */}
            <div className="space-y-1 text-xs font-medium">
              {onNewDesign && (
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onNewDesign();
                  }}
                  className="w-full px-3 py-2 rounded-lg hover:bg-surface-container flex items-center gap-2.5 text-primary text-left"
                >
                  <span className="material-symbols-outlined text-[18px]">add_circle</span>
                  <span>+ New Wish Design</span>
                </button>
              )}

              {onThemeToggle && (
                <button
                  onClick={() => {
                    onThemeToggle();
                  }}
                  className="w-full px-3 py-2 rounded-lg hover:bg-surface-container flex items-center justify-between text-on-surface text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[18px]">
                      {theme === 'light' ? 'dark_mode' : 'light_mode'}
                    </span>
                    <span>{theme === 'light' ? 'Obsidian Dark' : 'Light Canvas'}</span>
                  </div>
                  <span className="text-[10px] text-on-surface-variant uppercase font-semibold">
                    {theme}
                  </span>
                </button>
              )}

              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  alert('Profile & Studio settings');
                }}
                className="w-full px-3 py-2 rounded-lg hover:bg-surface-container flex items-center gap-2.5 text-on-surface text-left"
              >
                <span className="material-symbols-outlined text-[18px]">tune</span>
                <span>Studio Settings</span>
              </button>

              <div className="h-px bg-outline-variant/20 my-1"></div>

              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  signOut();
                }}
                className="w-full px-3 py-2 rounded-lg hover:bg-error-container/20 flex items-center gap-2.5 text-error text-left"
              >
                <span className="material-symbols-outlined text-[18px]">logout</span>
                <span>Sign Out (Supabase)</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
