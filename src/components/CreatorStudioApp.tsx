import React, { useState, useEffect } from 'react';
import { ProjectService } from '../services/projectService';
import { CreatorProject, ProjectStatus } from '../types/project';
import { Sidebar } from '../../ui/Sidebar';
import { BottomTabBar } from '../../ui/BottomTabBar';
import { TopBar } from '../../ui/TopBar';
import { CreatorDashboard } from './CreatorDashboard';
import { MyDesignsHub } from './MyDesignsHub';
import { NewDesignSheet } from './NewDesignSheet';
import { MarketplaceCard } from '../../ui/Card';
import { DataTable } from '../../ui/DataTable';
import { ChartWrapper } from '../../ui/ChartWrapper';
import { Button } from '../../ui/Button';

export const CreatorStudioApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'designs' | 'explore' | 'earnings'>('dashboard');
  const [projects, setProjects] = useState<CreatorProject[]>([]);
  const [metrics, setMetrics] = useState({
    totalRevenueINR: 48290,
    creatorEarningsINR: 38632,
    activePagesCount: 14,
    avgConversionRate: 8.4
  });
  const [isNewDesignOpen, setIsNewDesignOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeStudioProject, setActiveStudioProject] = useState<CreatorProject | null>(null);
  const [activeDevice, setActiveDevice] = useState<'mobile' | 'tablet' | 'desktop'>('mobile');

  // Load initial projects & metrics
  const refreshProjects = async () => {
    const list = await ProjectService.listProjects();
    setProjects(list);
    const m = await ProjectService.getMetrics();
    setMetrics(m);
  };

  useEffect(() => {
    refreshProjects();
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

  const handleCreateProject = async (params: {
    title: string;
    occasion: any;
    mode: 'blank' | 'curated';
    templateTheme?: string;
  }) => {
    const created = await ProjectService.createProject(params);
    await refreshProjects();
    setActiveStudioProject(created);
  };

  const handleDuplicateProject = async (id: string) => {
    await ProjectService.duplicateProject(id);
    await refreshProjects();
  };

  const handleDeleteProject = async (id: string) => {
    await ProjectService.deleteProject(id);
    await refreshProjects();
  };

  const handleUpdateStatus = async (id: string, status: ProjectStatus) => {
    await ProjectService.updateProjectStatus(id, status);
    await refreshProjects();
  };

  return (
    <div className={`min-h-screen bg-surface text-on-surface flex flex-col font-sans transition-colors duration-200 ${theme === 'dark' ? 'dark' : ''}`}>
      {/* Top Header */}
      <TopBar
        title={activeStudioProject ? activeStudioProject.title : "WishCraft Creator Studio"}
        isSaved={true}
        activeDevice={activeDevice}
        onDeviceChange={setActiveDevice}
        onBack={() => {
          if (activeStudioProject) {
            setActiveStudioProject(null);
          } else {
            window.location.href = '/';
          }
        }}
        onPreview={() => {
          alert('Previewing recipient wish view...');
        }}
        onSubmitReview={() => {
          if (activeStudioProject) {
            handleUpdateStatus(activeStudioProject.id, 'under_review');
            alert(`Project "${activeStudioProject.title}" submitted to WishCraft Admin review queue!`);
          }
        }}
      />

      {/* Main Body */}
      <div className="flex-1 flex overflow-hidden pt-14 pb-16 md:pb-0">
        {/* Desktop Sidebar (hidden on mobile) */}
        <Sidebar
          activeId={activeTab}
          onSelect={(id) => {
            setActiveStudioProject(null);
            setActiveTab(id as any);
          }}
          className="hidden md:flex shrink-0"
        />

        {/* Content Viewport Stage */}
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-8">
          {/* Active Canvas Editor Sub-view (Phase 2 Bridge) */}
          {activeStudioProject ? (
            <div className="max-w-5xl mx-auto space-y-6">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/30">
                <div className="flex items-center gap-3">
                  <Button variant="ghost" size="sm" onClick={() => setActiveStudioProject(null)}>
                    <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                    <span>Back to Dashboard</span>
                  </Button>
                  <div className="h-4 w-px bg-outline-variant/30"></div>
                  <div>
                    <h3 className="text-base font-semibold text-on-surface">{activeStudioProject.title}</h3>
                    <p className="text-xs text-on-surface-variant capitalize">{activeStudioProject.occasion} • {activeStudioProject.designData.theme}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm" onClick={() => handleUpdateStatus(activeStudioProject.id, 'published')}>
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    <span>Publish Live</span>
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => handleUpdateStatus(activeStudioProject.id, 'under_review')}>
                    <span>Submit for Review</span>
                  </Button>
                </div>
              </div>

              {/* 3-Column Phone Canvas Stage Simulator */}
              <div className="flex justify-center items-center py-6 bg-surface-container/40 rounded-3xl border border-outline-variant/20 min-h-[620px]">
                <div className={`relative bg-surface rounded-[40px] shadow-2xl border-4 border-outline/20 overflow-hidden transition-all duration-300 flex flex-col ${
                  activeDevice === 'mobile' ? 'w-[375px] h-[720px]' : activeDevice === 'tablet' ? 'w-[540px] h-[720px]' : 'w-[820px] h-[640px]'
                }`}>
                  {/* Stage Header */}
                  <div className="p-4 bg-surface-container-lowest border-b border-outline-variant/20 flex items-center justify-between">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">Canvas Stage</span>
                    <span className="text-[11px] text-on-surface-variant font-mono">390 x 844 px</span>
                  </div>

                  {/* Stage Canvas Content */}
                  <div className="flex-1 p-6 flex flex-col justify-between bg-gradient-to-br from-secondary/10 via-primary/5 to-surface text-center">
                    <div className="space-y-4 pt-10">
                      <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center text-primary text-3xl shadow-sm">
                        ✦
                      </div>
                      <h2 className="text-2xl font-serif font-bold text-on-surface">{activeStudioProject.title}</h2>
                      <p className="text-xs text-on-surface-variant max-w-xs mx-auto">
                        This keepsake is ready for interactive pieces: scratch cards, love meters, fingerprint biometric vaults, and music playlists.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/60 dark:bg-black/40 backdrop-blur-md border border-outline-variant/20 text-left space-y-2">
                      <div className="text-[10px] font-semibold text-primary uppercase tracking-wider">ACTIVE THEME PALETTE</div>
                      <div className="text-xs font-medium text-on-surface capitalize">{activeStudioProject.designData.theme}</div>
                      <div className="text-[11px] text-on-surface-variant">Soundtrack: {activeStudioProject.designData.musicTrack || 'Default Ambient Harp'}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Top Controls Bar: Theme Switcher & Status */}
              <div className="flex items-center justify-end gap-3 mb-6">
                <button
                  onClick={toggleTheme}
                  className="px-3 py-1.5 rounded-full bg-surface-container hover:bg-surface-container-high transition-colors text-xs font-medium text-on-surface flex items-center gap-1.5 border border-outline-variant/20"
                >
                  <span className="material-symbols-outlined text-[16px]">
                    {theme === 'light' ? 'dark_mode' : 'light_mode'}
                  </span>
                  <span>{theme === 'light' ? 'Obsidian Dark' : 'Light Canvas'}</span>
                </button>
              </div>

              {/* Tab 1: Creator Dashboard */}
              {activeTab === 'dashboard' && (
                <CreatorDashboard
                  projects={projects}
                  metrics={metrics}
                  onOpenNewDesign={() => setIsNewDesignOpen(true)}
                  onOpenStudio={(p) => setActiveStudioProject(p)}
                  onNavigateToTab={(t) => setActiveTab(t)}
                />
              )}

              {/* Tab 2: My Wish Designs (Multi-Project Hub) */}
              {activeTab === 'designs' && (
                <MyDesignsHub
                  projects={projects}
                  onOpenNewDesign={() => setIsNewDesignOpen(true)}
                  onOpenStudio={(p) => setActiveStudioProject(p)}
                  onDuplicateProject={handleDuplicateProject}
                  onDeleteProject={handleDeleteProject}
                  onUpdateStatus={handleUpdateStatus}
                />
              )}

              {/* Tab 3: Marketplace & Discovery */}
              {activeTab === 'explore' && (
                <div className="space-y-6 max-w-6xl mx-auto pb-12">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-semibold text-on-surface tracking-tight font-display-hero">
                      Curated Wish Marketplace
                    </h2>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Browse top-performing interactive templates crafted by our global creator community.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <MarketplaceCard
                      title="Celestial Constellation Reverie"
                      occasion="Birthday"
                      creatorName="Elena Vance"
                      creatorAvatar="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80"
                      priceInINR={99}
                      salesCount={382}
                      rating={4.9}
                      thumbnailUrl="https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&w=600&q=80"
                      onClone={() => {
                        handleCreateProject({
                          title: 'Celestial Constellation (My Copy)',
                          occasion: 'birthday',
                          mode: 'curated',
                          templateTheme: 'royal-velvet'
                        });
                      }}
                    />

                    <MarketplaceCard
                      title="Royal Velvet Midnight Vault"
                      occasion="Anniversary"
                      creatorName="Yash Jare"
                      creatorAvatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
                      priceInINR={149}
                      salesCount={614}
                      rating={5.0}
                      thumbnailUrl="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80"
                      onClone={() => {
                        handleCreateProject({
                          title: 'Royal Velvet Vault (My Copy)',
                          occasion: 'anniversary',
                          mode: 'curated',
                          templateTheme: 'obsidian-vault'
                        });
                      }}
                    />

                    <MarketplaceCard
                      title="Sapphire Starlight Proposal"
                      occasion="Proposal"
                      creatorName="Aria Chen"
                      creatorAvatar="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80"
                      priceInINR={199}
                      salesCount={249}
                      rating={4.8}
                      thumbnailUrl="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80"
                      onClone={() => {
                        handleCreateProject({
                          title: 'Sapphire Starlight (My Copy)',
                          occasion: 'proposal',
                          mode: 'curated',
                          templateTheme: 'sapphire-vault'
                        });
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Tab 4: Earnings & UPI Payout Engine */}
              {activeTab === 'earnings' && (
                <div className="space-y-6 max-w-6xl mx-auto pb-12">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-semibold text-on-surface tracking-tight font-display-hero">
                      Creator Earnings & Treasury
                    </h2>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Direct automated payouts via UPI / Razorpay with clear 80% Creator / 20% Platform split.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 space-y-2">
                      <div className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">AVAILABLE BALANCE</div>
                      <div className="text-3xl font-bold text-primary font-display-numeral">
                        ₹{metrics.creatorEarningsINR.toLocaleString('en-IN')}.00
                      </div>
                      <div className="text-xs text-on-surface-variant">Ready for instant UPI settlement</div>
                      <div className="pt-2">
                        <Button variant="primary" size="sm" className="w-full justify-center" onClick={() => alert('Payout request sent to your registered UPI ID!')}>
                          <span className="material-symbols-outlined text-[16px]">account_balance_wallet</span>
                          <span>Withdraw via UPI</span>
                        </Button>
                      </div>
                    </div>

                    <div className="col-span-1 md:col-span-2">
                      <ChartWrapper title="Revenue Velocity (INR ₹)" />
                    </div>
                  </div>

                  <DataTable />
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar (hidden on desktop) */}
      <BottomTabBar
        activeId={activeTab}
        onSelect={(id) => {
          setActiveStudioProject(null);
          setActiveTab(id as any);
        }}
        onCenterAction={() => setIsNewDesignOpen(true)}
      />

      {/* New Project Bottom Sheet / Modal */}
      <NewDesignSheet
        isOpen={isNewDesignOpen}
        onClose={() => setIsNewDesignOpen(false)}
        onCreateProject={handleCreateProject}
      />
    </div>
  );
};
