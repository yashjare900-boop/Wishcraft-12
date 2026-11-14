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
      <div className="pointer-events-auto flex items-center justify-between gap-1 px-3 py-1.5 bg-surface-container-lowest/85 dark:bg-[#0B0B12]/85 backdrop-blur-2xl rounded-full shadow-[0_12px_32px_-4px_rgba(13,14,21,0.12)] border border-black/5 dark:border-white/10 max-w-sm w-full">
        {SHELL_TABS.map((tab) => {
          const isActive = activeRoute === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onRouteChange(tab.id)}
              className={`flex flex-col items-center justify-center min-w-[54px] h-12 transition-colors relative ${
                isActive
                  ? 'text-primary dark:text-primary-fixed-dim font-semibold'
                  : 'text-on-surface-variant/70 hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[22px] transition-transform duration-200">
                {tab.icon}
              </span>
              <span className="text-[10px] tracking-tight mt-0.5 leading-none">
                {tab.label}
              </span>
              {isActive && (
                <span className="w-1 h-1 rounded-full bg-primary absolute bottom-1" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
