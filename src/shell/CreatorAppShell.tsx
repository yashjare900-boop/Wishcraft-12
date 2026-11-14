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
      <div className={`min-h-screen bg-surface text-on-surface font-sans transition-colors duration-200 ${theme === 'dark' ? 'dark' : ''}`}>
        {/* ================= MOBILE SHELL NAVIGATION ================= */}
        <MobileTopBar
          onNewDesign={() => setIsNewDesignOpen(true)}
          onThemeToggle={toggleTheme}
          theme={theme}
        />

        {/* ================= DESKTOP SHELL NAVIGATION ================= */}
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

        {/* ================= MAIN CONTENT VIEWPORT ================= */}
        <div className="md:pl-[72px]">
          <main className="w-full pt-20 md:pt-24 pb-24 md:pb-12 px-4 md:px-10 min-h-screen">
            {activeStudioProject ? (
              <div className="max-w-5xl mx-auto space-y-6">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/30">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setActiveStudioProject(null)}
                      className="px-3 py-1.5 rounded-full hover:bg-surface-container text-xs font-semibold text-on-surface flex items-center gap-1.5"
                    >
                      <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                      <span>Back to {activeRoute === 'overview' ? 'Overview' : 'My Designs'}</span>
                    </button>
                    <div className="h-4 w-px bg-outline-variant/30"></div>
                    <div>
                      <h3 className="text-sm font-semibold text-on-surface">{activeStudioProject.title}</h3>
                      <p className="text-[11px] text-on-surface-variant capitalize">{activeStudioProject.occasion} • {activeStudioProject.designData.theme}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold text-primary uppercase px-2 py-0.5 rounded bg-primary/10">
                      Studio Canvas Mode
                    </span>
                  </div>
                </div>

                <div className="flex justify-center items-center py-8 bg-surface-container/30 rounded-3xl border border-outline-variant/20 min-h-[580px]">
                  <div className="relative w-[375px] h-[720px] bg-surface rounded-[40px] shadow-2xl border-4 border-outline/20 overflow-hidden flex flex-col">
                    <div className="p-4 bg-surface-container-lowest border-b border-outline-variant/20 flex items-center justify-between">
                      <span className="text-xs font-semibold text-primary uppercase">Phone 390 Stage</span>
                      <span className="text-[11px] text-on-surface-variant font-mono">390 x 844</span>
                    </div>
                    <div className="flex-1 p-6 flex flex-col justify-between bg-gradient-to-br from-secondary/10 via-primary/5 to-surface text-center">
                      <div className="space-y-4 pt-10">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-3xl shadow-sm">
                          ✦
                        </div>
                        <h2 className="text-2xl font-serif font-bold text-on-surface">{activeStudioProject.title}</h2>
                        <p className="text-xs text-on-surface-variant max-w-xs mx-auto">
                          Ready for visual composition: interactive biometric lock, scratch foil, or audio playlist.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-white/60 dark:bg-black/40 backdrop-blur-md border border-outline-variant/20 text-left text-xs space-y-1">
                        <div className="text-[10px] font-semibold text-primary uppercase">Format Foundation</div>
                        <div className="font-semibold text-on-surface capitalize">{activeStudioProject.designData.format}</div>
                        <div className="text-[11px] text-on-surface-variant">Theme: {activeStudioProject.designData.theme}</div>
                      </div>
                    </div>
                  </div>
                </div>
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

        {/* Mobile Bottom Tab Bar (5 tabs shown in design) */}
        <MobileBottomTabBar
          activeRoute={activeRoute}
          onRouteChange={handleRouteChange}
        />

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

