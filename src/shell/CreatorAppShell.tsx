import React, { useState, useEffect } from 'react';
import { ShellRoute } from './types';
import { ProtectedRoute } from '../auth/ProtectedRoute';
import { MobileTopBar } from './MobileTopBar';
import { MobileBottomTabBar } from './MobileBottomTabBar';
import { DesktopSidebar } from './DesktopSidebar';
import { DesktopTopBar } from './DesktopTopBar';
import {
  OverviewPlaceholder,
  MyDesignsPlaceholder,
  EarningsPlaceholder,
  ReferralsPlaceholder,
  MorePlaceholder
} from './PlaceholderPages';
import { NewDesignSheet } from '../components/NewDesignSheet';

export const CreatorAppShell: React.FC = () => {
  // Sync route with URL hash: #/overview, #/designs, etc.
  const getInitialRoute = (): ShellRoute => {
    const hash = window.location.hash.replace('#/', '').toLowerCase();
    if (['overview', 'designs', 'earnings', 'referrals', 'more'].includes(hash)) {
      return hash as ShellRoute;
    }
    return 'overview';
  };

  const [activeRoute, setActiveRoute] = useState<ShellRoute>(getInitialRoute);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [searchQuery, setSearchQuery] = useState('');
  const [isNewDesignOpen, setIsNewDesignOpen] = useState(false);

  // Synchronize hash with active route
  const handleRouteChange = (route: ShellRoute) => {
    setActiveRoute(route);
    window.location.hash = `#/${route}`;
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').toLowerCase();
      if (['overview', 'designs', 'earnings', 'referrals', 'more'].includes(hash)) {
        setActiveRoute(hash as ShellRoute);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Theme toggle
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.removeAttribute('data-theme');
    }
  };

  return (
    <ProtectedRoute>
      <div className={`min-h-screen bg-surface text-on-surface font-sans transition-colors duration-200 ${theme === 'dark' ? 'dark' : ''}`}>
        {/* ================= MOBILE SHELL NAVIGATION ================= */}
        {/* Mobile Top Bar with avatar and name menu */}
        <MobileTopBar
          onNewDesign={() => setIsNewDesignOpen(true)}
          onThemeToggle={toggleTheme}
          theme={theme}
        />

        {/* ================= DESKTOP SHELL NAVIGATION ================= */}
        {/* Desktop Left Sidebar (72px fixed dock) */}
        <DesktopSidebar
          activeRoute={activeRoute}
          onRouteChange={handleRouteChange}
          onThemeToggle={toggleTheme}
          theme={theme}
        />

        {/* Desktop Top Bar (search, auto-synced, new design, avatar) */}
        <DesktopTopBar
          onNewDesign={() => setIsNewDesignOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* ================= MAIN CONTENT VIEWPORT ================= */}
        <div className="md:pl-[72px]">
          <main className="w-full pt-20 md:pt-24 pb-24 md:pb-12 px-4 md:px-10 min-h-screen">
            {activeRoute === 'overview' && (
              <OverviewPlaceholder onNewDesign={() => setIsNewDesignOpen(true)} />
            )}
            {activeRoute === 'designs' && (
              <MyDesignsPlaceholder onNewDesign={() => setIsNewDesignOpen(true)} />
            )}
            {activeRoute === 'earnings' && (
              <EarningsPlaceholder />
            )}
            {activeRoute === 'referrals' && (
              <ReferralsPlaceholder />
            )}
            {activeRoute === 'more' && (
              <MorePlaceholder />
            )}
          </main>
        </div>

        {/* Mobile Bottom Tab Bar (5 tabs shown in design) */}
        <MobileBottomTabBar
          activeRoute={activeRoute}
          onRouteChange={handleRouteChange}
        />

        {/* New Wish Design Sheet */}
        <NewDesignSheet
          isOpen={isNewDesignOpen}
          onClose={() => setIsNewDesignOpen(false)}
          onCreateProject={(params) => {
            alert(`Created new project: ${params.title} (${params.occasion})`);
            setIsNewDesignOpen(false);
            handleRouteChange('designs');
          }}
        />
      </div>
    </ProtectedRoute>
  );
};
