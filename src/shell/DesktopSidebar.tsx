import React from 'react';
import { ShellRoute, SHELL_TABS } from './types';
import { useSupabaseAuth } from '../auth/SupabaseAuthContext';

interface DesktopSidebarProps {
  activeRoute: ShellRoute;
  onRouteChange: (route: ShellRoute) => void;
  onThemeToggle?: () => void;
  theme?: 'light' | 'dark';
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  activeRoute,
  onRouteChange,
  onThemeToggle,
  theme = 'light'
}) => {
  const { user } = useSupabaseAuth();
  const userName = user?.user_metadata?.full_name || 'Elena Vance';
  const userAvatar = user?.user_metadata?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80';

  return (
    <aside className="fixed left-0 top-0 h-full w-[72px] bg-surface/80 backdrop-blur-xl z-50 hidden md:flex flex-col items-center justify-between py-6 border-r border-black/5 dark:border-white/5 shadow-[0_1px_8px_rgba(0,0,0,0.04)] select-none">
      {/* Top: Brand Logo Mark */}
      <div className="flex flex-col items-center gap-6 w-full">
        <button
          onClick={() => onRouteChange('overview')}
          className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center text-white shadow-[0_4px_16px_rgba(0,88,190,0.25)] transition-transform hover:scale-105"
          title="WishCraft Studio"
        >
          <span className="material-symbols-outlined text-[24px]">auto_awesome</span>
        </button>

        {/* Navigation Item Dock */}
        <nav className="flex flex-col items-center gap-2 w-full px-2">
          {SHELL_TABS.map((tab) => {
            const isActive = activeRoute === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onRouteChange(tab.id)}
                className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 relative group ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container shadow-[0_0_16px_rgba(0,112,237,0.35)] font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
                title={tab.label}
              >
                <span className="material-symbols-outlined text-[22px]">{tab.icon}</span>

                {/* Tooltip on hover */}
                <span className="absolute left-[64px] px-2.5 py-1 rounded-lg bg-surface-container-highest text-on-surface text-xs font-medium whitespace-nowrap shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 border border-outline-variant/30">
                  {tab.label}
                </span>

                {/* Active indicator dot */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 rounded-r-full bg-primary" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Dock: Theme Switcher, Settings, and User Profile Avatar */}
      <div className="flex flex-col items-center gap-3">
        {onThemeToggle && (
          <button
            onClick={onThemeToggle}
            className="w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all group relative"
            title={theme === 'light' ? 'Switch to Obsidian Dark' : 'Switch to Light Canvas'}
          >
            <span className="material-symbols-outlined text-[20px]">
              {theme === 'light' ? 'dark_mode' : 'light_mode'}
            </span>
            <span className="absolute left-[56px] px-2.5 py-1 rounded-lg bg-surface-container-highest text-on-surface text-xs font-medium whitespace-nowrap shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 border border-outline-variant/30">
              {theme === 'light' ? 'Obsidian Dark' : 'Light Canvas'}
            </span>
          </button>
        )}

        <button
          onClick={() => onRouteChange('more')}
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all group relative ${
            activeRoute === 'more'
              ? 'bg-surface-container-high text-primary'
              : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
          }`}
          title="Studio Settings"
        >
          <span className="material-symbols-outlined text-[20px]">tune</span>
          <span className="absolute left-[56px] px-2.5 py-1 rounded-lg bg-surface-container-highest text-on-surface text-xs font-medium whitespace-nowrap shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 border border-outline-variant/30">
            Settings
          </span>
        </button>

        {/* User Avatar */}
        <div className="w-8 h-8 rounded-full overflow-hidden bg-primary flex items-center justify-center ring-2 ring-primary/30 cursor-pointer" title={userName}>
          <img src={userAvatar} alt={userName} className="w-full h-full object-cover" />
        </div>
      </div>
    </aside>
  );
};
