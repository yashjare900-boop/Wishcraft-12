import React from 'react';
import { ShellRoute, SHELL_TABS } from './types';

interface MobileBottomTabBarProps {
  activeRoute: ShellRoute;
  onRouteChange: (route: ShellRoute) => void;
}

export const MobileBottomTabBar: React.FC<MobileBottomTabBarProps> = ({
  activeRoute,
  onRouteChange,
}) => {
  // Mobile displays the 5 canonical primary tabs from the Stitch design
  const mobileTabs = SHELL_TABS.filter(t => t.id !== 'plugins');

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 pb-safe pointer-events-none flex justify-center px-4 mb-3 md:hidden select-none">
      <div className="pointer-events-auto flex items-center justify-around gap-1 px-2.5 py-1.5 liquid-glass-nav rounded-full max-w-sm w-full">
        {mobileTabs.map((tab) => {
          const isActive = activeRoute === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onRouteChange(tab.id)}
              className={`flex flex-col items-center justify-center flex-1 h-12 rounded-2xl transition-all duration-300 relative active:scale-90 ${
                isActive
                  ? 'text-[#7C5CFF] dark:text-[#A78BFA] font-bold bg-[#7C5CFF]/15 dark:bg-[#7C5CFF]/25 shadow-sm shadow-[#7C5CFF]/20'
                  : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white font-semibold'
              }`}
            >
              <span className={`material-symbols-outlined text-[22px] transition-transform duration-300 ${isActive ? 'scale-110 -translate-y-0.5' : ''}`}>
                {tab.icon}
              </span>
              <span className="text-[10px] tracking-tight mt-0.5 leading-none">
                {tab.label}
              </span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#FF8FB8] absolute bottom-1 shadow-[0_0_8px_#7C5CFF]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
