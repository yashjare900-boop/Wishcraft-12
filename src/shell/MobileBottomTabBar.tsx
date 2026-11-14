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
  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 pb-safe pointer-events-none flex justify-center px-4 mb-3 md:hidden select-none">
      <div className="pointer-events-auto flex items-center justify-between gap-1 px-3 py-1.5 bg-white/95 dark:bg-[#0B0B12]/95 backdrop-blur-3xl rounded-full shadow-[0_12px_36px_rgba(13,14,21,0.18)] border border-black/10 dark:border-white/15 max-w-md w-full">
        {SHELL_TABS.map((tab) => {
          const isActive = activeRoute === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onRouteChange(tab.id)}
              className={`flex flex-col items-center justify-center min-w-[50px] h-12 transition-colors relative ${
                isActive
                  ? 'text-[#7C5CFF] font-bold'
                  : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              <span className="material-symbols-outlined text-[22px] transition-transform duration-200">
                {tab.icon}
              </span>
              <span className="text-[10px] tracking-tight mt-0.5 leading-none">
                {tab.label}
              </span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#FF8FB8] absolute bottom-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
