import React from 'react';
import { cn } from '../src/lib/utils';

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  variant?: 'pill' | 'segmented' | 'underline';
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  variant = 'segmented',
  className,
}) => {
  if (variant === 'segmented') {
    return (
      <div className={cn(
        "inline-flex max-w-full overflow-x-auto no-scrollbar p-1.5 rounded-full liquid-glass border border-white/50 dark:border-white/10 gap-1.5 select-none shadow-sm backdrop-blur-xl",
        className
      )}>
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={cn(
                "h-8 px-4 rounded-full text-xs font-medium font-inter transition-all duration-200 inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap active:scale-[0.97]",
                isActive
                  ? "bg-gradient-to-r from-[#7C5CFF] to-[#FF8FB8] text-white shadow-md shadow-[#7C5CFF]/30 font-semibold ring-1 ring-white/30"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-black/5 dark:hover:bg-white/10"
              )}
            >
              {tab.icon && <span className="text-sm shrink-0">{tab.icon}</span>}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded-full font-bold",
                  isActive 
                    ? "bg-white/25 text-white backdrop-blur-sm border border-white/30" 
                    : "bg-black/5 dark:bg-white/10 text-on-surface-variant border border-black/5 dark:border-white/10"
                )}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === 'pill') {
    return (
      <div className={cn("flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar select-none", className)}>
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={cn(
                "h-8 px-4 rounded-full text-xs font-medium tracking-tight transition-all duration-150 inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap active:scale-[0.97]",
                isActive
                  ? "bg-gradient-to-r from-[#7C5CFF] to-[#FF8FB8] text-white shadow-md shadow-[#7C5CFF]/30 font-semibold ring-1 ring-white/30"
                  : "liquid-glass hover:bg-white/80 dark:hover:bg-white/10 text-on-surface-variant hover:text-on-surface border border-white/40 dark:border-white/10"
              )}
            >
              {tab.icon && <span>{tab.icon}</span>}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span className={cn(
                  "text-[10px] px-1.5 py-0.5 rounded-full font-bold",
                  isActive
                    ? "bg-white/25 text-white backdrop-blur-sm border border-white/30"
                    : "bg-black/5 dark:bg-white/10 text-on-surface-variant"
                )}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  // Underline variant
  return (
    <div className={cn("flex border-b border-black/5 dark:border-white/10 gap-6 select-none overflow-x-auto no-scrollbar", className)}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={cn(
              "py-3 font-label-md text-sm transition-colors relative inline-flex items-center gap-2 shrink-0 whitespace-nowrap",
              isActive ? "text-[#7C5CFF] font-semibold" : "text-on-surface-variant hover:text-on-surface"
            )}
          >
            {tab.icon && <span>{tab.icon}</span>}
            <span>{tab.label}</span>
            {isActive && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-gradient-to-r from-[#7C5CFF] to-[#FF8FB8] rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
