import React, { useState, useRef, useEffect } from 'react';
import { useSupabaseAuth } from '../auth/SupabaseAuthContext';

interface DesktopTopBarProps {
  onNewDesign?: () => void;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}

export const DesktopTopBar: React.FC<DesktopTopBarProps> = ({
  onNewDesign,
  searchQuery = '',
  onSearchChange
}) => {
  const { user, signOut } = useSupabaseAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const userName = user?.user_metadata?.full_name || 'Elena Vance';
  const userAvatar = user?.user_metadata?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80';
  const userEmail = user?.email || 'elena.vance@wishcraft.app';

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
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
    <header className="fixed top-0 left-[72px] right-0 h-16 bg-white/80 dark:bg-[#0B0B12]/80 backdrop-blur-2xl z-40 shadow-[0_4px_24px_rgba(0,0,0,0.04)] border-b border-black/[0.08] dark:border-white/10 hidden md:block select-none">
      <div className="h-16 w-full max-w-6xl mx-auto px-6 flex items-center justify-between gap-4">
        {/* Search Field matching Stitch export */}
        <div className="flex items-center flex-1 max-w-md">
          <div className="relative w-full">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-[18px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Search templates, assets, or canvases..."
              className="w-full h-10 pl-9 pr-4 rounded-xl bg-white/60 dark:bg-zinc-900/60 text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:bg-white dark:focus:bg-zinc-900 transition-all border border-black/10 dark:border-white/10 focus:border-[#7C5CFF] shadow-inner"
            />
          </div>
        </div>

        {/* Right Actions: Auto-synced chip, New Design button, and User Avatar Menu */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/60 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 text-xs shadow-sm border border-black/5 dark:border-white/10">
            <span className="material-symbols-outlined text-[16px] text-[#7C5CFF]">cloud_done</span>
            <span className="font-semibold text-[11px]">Auto-synced</span>
          </div>

          {onNewDesign && (
            <button
              onClick={onNewDesign}
              className="h-10 px-5 rounded-full liquid-btn-primary text-white font-bold text-xs flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              <span>New design</span>
            </button>
          )}

          {/* User Avatar with Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center gap-2 p-1 pr-2.5 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-all border border-transparent hover:border-black/5 dark:hover:border-white/10"
            >
              <div className="w-8 h-8 rounded-full overflow-hidden bg-primary ring-2 ring-[#7C5CFF]/30 shrink-0">
                <img src={userAvatar} alt={userName} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-bold text-zinc-900 dark:text-white hidden lg:inline">
                {userName}
              </span>
              <span className="material-symbols-outlined text-[16px] text-zinc-500 dark:text-zinc-400">
                {isMenuOpen ? 'expand_less' : 'expand_more'}
              </span>
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 top-12 w-64 rounded-2xl bg-white dark:bg-[#12121E] border border-black/10 dark:border-white/15 shadow-2xl p-3 z-50 backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-150">
                <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/20 mb-2">
                  <div className="text-xs font-semibold text-on-surface">{userName}</div>
                  <div className="text-[10.5px] text-on-surface-variant truncate">{userEmail}</div>
                  <span className="inline-block mt-1 px-2 py-0.2 rounded-full text-[9px] font-bold bg-primary/10 text-primary uppercase">
                    👑 Studio Pro Creator
                  </span>
                </div>

                <div className="space-y-1 text-xs font-medium">
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      alert('Account Settings');
                    }}
                    className="w-full px-3 py-2 rounded-lg hover:bg-surface-container flex items-center gap-2.5 text-on-surface text-left"
                  >
                    <span className="material-symbols-outlined text-[18px]">manage_accounts</span>
                    <span>Account Settings</span>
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
        </div>
      </div>
    </header>
  );
};
