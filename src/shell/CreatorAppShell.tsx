import React, { useState, useEffect } from 'react';
import { ShellRoute } from './types';
import { ProtectedRoute } from '../auth/ProtectedRoute';
import { MobileTopBar } from './MobileTopBar';
import { MobileBottomTabBar } from './MobileBottomTabBar';
import { DesktopSidebar } from './DesktopSidebar';
import { DesktopTopBar } from './DesktopTopBar';
import { OverviewScreen } from '../screens/OverviewScreen';
import { MyDesignsScreen } from '../screens/MyDesignsScreen';
import { EarningsScreen } from '../screens/EarningsScreen';
import { ReferralsScreen } from '../screens/ReferralsScreen';
import { MorePlaceholder } from './PlaceholderPages';
import { NewDesignModal } from '../screens/NewDesignModal';
import { useProjects } from '../hooks/useProjects';
import { CreatorProject } from '../types/schema';
import { WishEditor } from '../editor/WishEditor';
import { PluginStorePage } from '../screens/PluginStorePage';

export const CreatorAppShell: React.FC = () => {
  // Sync route with URL hash: #/overview, #/designs, etc.
  const getInitialRoute = (): ShellRoute => {
    const hash = window.location.hash.replace('#/', '').toLowerCase();
    if (['overview', 'designs', 'plugins', 'earnings', 'referrals', 'more'].includes(hash)) {
      return hash as ShellRoute;
    }
    return 'overview';
  };

  const [activeRoute, setActiveRoute] = useState<ShellRoute>(getInitialRoute);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('wishcraft-theme');
      if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        document.documentElement.setAttribute('data-theme', 'dark');
        return 'dark';
      }
      document.documentElement.classList.remove('dark');
      document.documentElement.removeAttribute('data-theme');
    }
    return 'light';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [isNewDesignOpen, setIsNewDesignOpen] = useState(false);
  const [activeStudioProject, setActiveStudioProject] = useState<CreatorProject | null>(null);

  const { createProject } = useProjects();

  // Synchronize hash with active route
  const handleRouteChange = (route: ShellRoute) => {
    setActiveStudioProject(null);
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
    localStorage.setItem('wishcraft-theme', next);
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.removeAttribute('data-theme');
    }
  };

  const handleCreateNewProject = async (title: string, starterType: string) => {
    const created = await createProject(title, starterType);
    setIsNewDesignOpen(false);
    handleRouteChange('designs');
    setActiveStudioProject(created);
  };

  return (
    <ProtectedRoute>
      <div className={`min-h-screen bg-surface text-on-surface font-sans transition-colors duration-200 relative ${theme === 'dark' ? 'dark' : ''}`}>
        {/* ================= AMBIENT LIQUID GLASS ORBS (REFRACTION ENGINE) ================= */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
          <div className="absolute -top-24 -left-20 w-96 h-96 rounded-full liquid-orb-violet blur-3xl opacity-70"></div>
          <div className="absolute top-1/3 -right-20 w-80 h-80 rounded-full liquid-orb-pink blur-3xl opacity-60"></div>
          <div className="absolute -bottom-20 left-1/4 w-96 h-96 rounded-full liquid-orb-cyan blur-3xl opacity-45"></div>
        </div>

        {/* ================= MOBILE SHELL NAVIGATION ================= */}
        {!activeStudioProject && (
          <MobileTopBar
            onNewDesign={() => setIsNewDesignOpen(true)}
            onThemeToggle={toggleTheme}
            theme={theme}
          />
        )}

        {/* ================= DESKTOP SHELL NAVIGATION ================= */}
        {!activeStudioProject && (
          <>
            <DesktopSidebar
              activeRoute={activeRoute}
              onRouteChange={handleRouteChange}
              onThemeToggle={toggleTheme}
              theme={theme}
            />

            <DesktopTopBar
              onNewDesign={() => setIsNewDesignOpen(true)}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </>
        )}

        {/* ================= MAIN CONTENT VIEWPORT ================= */}
        <div className={activeStudioProject ? "" : "md:pl-[72px]"}>
          <main className={activeStudioProject ? "w-full h-screen overflow-hidden p-0" : "w-full pt-20 md:pt-24 pb-36 md:pb-12 px-4 md:px-10 min-h-screen"}>
            {activeStudioProject ? (
              <div className="fixed inset-0 z-50 bg-[#f4f5f7] dark:bg-[#090b14]">
                <WishEditor
                  project={activeStudioProject}
                  onBack={() => setActiveStudioProject(null)}
                  onOpenPluginStore={() => {
                    setActiveStudioProject(null);
                    handleRouteChange('plugins');
                  }}
                  onSubmitForReview={() => {
                    // Let internal SubmitForReviewDialog handle the full workflow
                  }}
                />
              </div>
            ) : (
              <>
                {activeRoute === 'overview' && (
                  <OverviewScreen
                    onNewDesign={() => setIsNewDesignOpen(true)}
                    onOpenStudio={(project) => setActiveStudioProject(project)}
                    onNavigateTab={handleRouteChange}
                  />
                )}
                {activeRoute === 'designs' && (
                  <MyDesignsScreen
                    onNewDesign={() => setIsNewDesignOpen(true)}
                    onOpenStudio={(project) => setActiveStudioProject(project)}
                  />
                )}
                {activeRoute === 'plugins' && (
                  <PluginStorePage
                    onBack={() => handleRouteChange('overview')}
                    onOpenInStudio={() => handleRouteChange('designs')}
                  />
                )}
                {activeRoute === 'earnings' && (
                  <EarningsScreen />
                )}
                {activeRoute === 'referrals' && (
                  <ReferralsScreen />
                )}
                {activeRoute === 'more' && (
                  <MorePlaceholder />
                )}
              </>
            )}
          </main>
        </div>

        {/* Mobile Bottom Tab Bar (5 tabs shown in design - ONLY visible in Shell, NEVER inside canvas) */}
        {!activeStudioProject && (
          <MobileBottomTabBar
            activeRoute={activeRoute}
            onRouteChange={handleRouteChange}
          />
        )}

        {/* New Wish Design Modal (Exact Stitch Design) */}
        <NewDesignModal
          isOpen={isNewDesignOpen}
          onClose={() => setIsNewDesignOpen(false)}
          onCreateProject={handleCreateNewProject}
        />
      </div>
    </ProtectedRoute>
  );
};

