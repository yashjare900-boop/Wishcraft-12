import React from 'react';
import { cn } from '../src/lib/utils';

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: string | number;
}

export interface SidebarProps {
  navItems?: SidebarNavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  brandTitle?: string;
  userName?: string;
  userEmail?: string;
  userAvatar?: string;
  quotaUsed?: string;
  className?: string;
}

export const defaultSidebarNavItems: SidebarNavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
  },
  {
    id: 'my_designs',
    label: 'My Designs',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'marketplace',
    label: 'Marketplace',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
  },
  {
    id: 'earnings',
    label: 'Earnings & Payouts',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: 'analytics',
    label: 'Performance Stats',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export const Sidebar: React.FC<SidebarProps> = ({
  navItems = defaultSidebarNavItems,
  activeId,
  onSelect,
  brandTitle = 'WishCraft Studio',
  userName = 'Yash Jare',
  userEmail = 'creator@wishcraft.in',
  userAvatar = 'Y',
  quotaUsed = '14 / 50 Active Wishes',
  className,
}) => {
  return (
    <aside className={cn(
      "w-[260px] h-screen bg-surface-container-lowest text-on-surface border-r border-black/[0.06] dark:border-white/10 dark:bg-surface-container-low flex flex-col justify-between p-5 select-none shrink-0",
      className
    )}>
      {/* Top: Brand Header */}
      <div>
        <div className="flex items-center gap-3 px-2 py-3 mb-6">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-secondary to-tertiary flex items-center justify-center text-white font-bold text-sm shadow-md">
            ✦
          </div>
          <div>
            <h2 className="font-headline-sm text-sm font-semibold tracking-tight text-on-surface">
              {brandTitle}
            </h2>
            <span className="font-label-uppercase text-[10px] text-primary font-semibold tracking-wider">
              CREATOR HUB
            </span>
          </div>
        </div>

        {/* Navigation Link Stack */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                className={cn(
                  "w-full h-11 px-3.5 rounded-full flex items-center justify-between text-sm font-medium font-inter transition-all duration-150",
                  isActive
                    ? "bg-on-surface text-surface-container-lowest font-semibold shadow-sm dark:bg-white dark:text-black"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                )}
              >
                <div className="flex items-center gap-3">
                  <span className={cn(isActive ? "text-primary dark:text-secondary" : "text-on-surface-variant")}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/10 dark:bg-white/10">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom: Cloud Storage Meter & User Profile */}
      <div className="space-y-4 pt-4 border-t border-black/5 dark:border-white/5">
        {/* Storage Meter */}
        <div className="p-3.5 rounded-2xl bg-surface-container-low dark:bg-surface-container">
          <div className="flex items-center justify-between text-xs font-medium mb-1.5">
            <span className="text-on-surface-variant font-label-uppercase text-[10px]">Cloud Capacity</span>
            <span className="text-primary font-semibold text-[11px]">{quotaUsed}</span>
          </div>
          <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-secondary to-primary rounded-full w-[28%]" />
          </div>
        </div>

        {/* User Card */}
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-secondary/20 to-primary/20 text-primary font-semibold flex items-center justify-center text-sm border border-primary/20">
              {userAvatar}
            </div>
            <div className="flex flex-col text-left">
              <span className="font-label-md text-xs font-semibold text-on-surface line-clamp-1">
                {userName}
              </span>
              <span className="text-[11px] text-on-surface-variant line-clamp-1">
                {userEmail}
              </span>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-500" title="Online" />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
