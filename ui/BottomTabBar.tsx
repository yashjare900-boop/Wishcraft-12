import React from 'react';
import { cn } from '../src/lib/utils';

export interface TabBarItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number | string;
  isAction?: boolean; // Center action button (+ Create)
}

export interface BottomTabBarProps {
  items?: TabBarItem[];
  activeId: string;
  onChange?: (id: string) => void;
  onSelect?: (id: string) => void;
  onCenterAction?: () => void;
  className?: string;
}

export const defaultBottomNavItems: TabBarItem[] = [
  {
    id: 'dashboard',
    label: 'Home',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    id: 'designs',
    label: 'Designs',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'create',
    label: 'Create',
    isAction: true,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>
    ),
  },
  {
    id: 'explore',
    label: 'Explore',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    id: 'earnings',
    label: 'Earnings',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  items = defaultBottomNavItems,
  activeId,
  onChange,
  onSelect,
  onCenterAction,
  className,
}) => {
  const handleItemClick = (id: string, isAction?: boolean) => {
    if (isAction && onCenterAction) {
      onCenterAction();
      return;
    }
    if (onSelect) onSelect(id);
    if (onChange) onChange(id);
  };

  return (
    <nav className={cn(
      "fixed bottom-0 inset-x-0 z-40 h-16 bg-surface-container-lowest/90 backdrop-blur-xl border-t border-black/5 dark:border-white/10 flex items-center justify-around px-4 select-none md:hidden",
      className
    )}>
      {items.map((item) => {
        const isActive = item.id === activeId || (item.id === 'dashboard' && activeId === 'home');

        // Elevated Center Create Button
        if (item.isAction) {
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleItemClick(item.id, true)}
              className="-mt-5 w-12 h-12 rounded-full bg-gradient-to-r from-secondary to-tertiary text-white shadow-[0_8px_20px_rgba(94,57,224,0.35)] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
              title={item.label}
            >
              {item.icon}
            </button>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleItemClick(item.id, false)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 w-12 py-1 transition-colors relative",
              isActive ? "text-primary dark:text-primary-fixed-dim" : "text-on-surface-variant hover:text-on-surface"
            )}
          >
            <div className="relative">
              {item.icon}
              {item.badge !== undefined && (
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-tertiary" />
              )}
            </div>
            <span className={cn(
              "text-[10px] tracking-tight leading-none",
              isActive ? "font-semibold" : "font-medium"
            )}>
              {item.label}
            </span>
            {isActive && (
              <span className="w-1 h-1 rounded-full bg-primary -mb-1" />
            )}
          </button>
        );
      })}
    </nav>
  );
};

export default BottomTabBar;
