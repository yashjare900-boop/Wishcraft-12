import React, { useState } from 'react';
import {
  Button,
  StatusChip,
  FilterChip,
  Card,
  MetricCard,
  ProjectCard,
  MarketplaceCard,
  Sheet,
  Modal,
  Tabs,
  BottomTabBar,
  Sidebar,
  TopBar,
  Input,
  Textarea,
  Toggle,
  ChartWrapper,
  DataTable,
  EmptyState,
} from '../../ui';
import { CreatorStudioApp } from '../components/CreatorStudioApp';
import { CreatorAppShell } from '../shell/CreatorAppShell';
import { WishEditor } from '../editor/WishEditor';
import { STARTER_TEMPLATES } from '../data/starterTemplates';
import { CreatorProject } from '../types/schema';
import { SubmitForReviewDialog } from '../components/SubmitForReviewDialog';
import { PluginStorePage } from '../screens/PluginStorePage';

export const DesignSystemPreview: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [activeTab, setActiveTab] = useState('shell');
  const [filterActive, setFilterActive] = useState('all');
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toggleState1, setToggleState1] = useState(true);
  const [toggleState2, setToggleState2] = useState(false);
  const [inputText, setInputText] = useState('My Bespoke Anniversary Wish');
  const [activeBottomTab, setActiveBottomTab] = useState('home');
  const [activeSidebarNav, setActiveSidebarNav] = useState('dashboard');
  const [activeDeviceToggle, setActiveDeviceToggle] = useState<'phone' | 'tablet' | 'desktop'>('phone');
  const [selectedScreenshot, setSelectedScreenshot] = useState('earnings_desktop');
  const [isDemoReviewOpen, setIsDemoReviewOpen] = useState(false);
  const [demoReviewProject, setDemoReviewProject] = useState<CreatorProject>({
    id: 'demo_review_project',
    creatorUid: 'current_creator',
    creatorEmail: 'elena.vance@wishcraft.app',
    title: 'Peach Blossom Whispers',
    occasion: 'anniversary',
    status: 'needs_changes',
    priceInINR: 199,
    totalSales: 12,
    totalRevenue: 2388,
    creatorEarnings: 1910,
    viewsCount: 420,
    thumbnailUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80',
    designData: {
      format: 'interactive_story',
      theme: 'royal-velvet',
      pages: [
        {
          id: 'p1',
          title: 'Cover Page',
          pieces: [
            { id: 'b1', type: 'heading', content: { text: 'To My One & Only' } },
            { id: 'b2', type: 'letter', content: { body: 'Here is our little secret story...' } }
          ]
        }
      ]
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    if (next === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const screenshots: Record<string, { title: string; path: string; form: string }> = {
    earnings_desktop: {
      title: 'Desktop Earnings & Ledger',
      path: '/design/stitch/wishcraft_earnings_desktop/screen.png',
      form: 'Desktop',
    },
    dashboard: {
      title: 'Mobile Creator Dashboard',
      path: '/design/stitch/wishcraft_dashboard/screen.png',
      form: 'Mobile',
    },
    my_designs: {
      title: 'My Designs Workspace',
      path: '/design/stitch/wishcraft_my_designs_desktop/screen.png',
      form: 'Desktop',
    },
    new_sheet: {
      title: 'Creation Bottom Sheet',
      path: '/design/stitch/wishcraft_new_design_sheet/screen.png',
      form: 'Mobile',
    },
    home: {
      title: 'Marketplace Discovery Feed',
      path: '/design/stitch/wishcraft_home/screen.png',
      form: 'Mobile',
    },
    studio_editor: {
      title: '3-Column Studio Canvas',
      path: '/design/stitch/wishcraft_studio_desktop_canvas_editor_complete/screen.png',
      form: 'Desktop',
    },
  };

  return (
    <div className={`min-h-screen relative bg-surface text-on-surface font-inter transition-colors duration-200 overflow-x-hidden ${theme === 'dark' ? 'dark' : ''}`}>
      {/* Ambient background fluid orbs for refraction */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="liquid-orb-violet -top-20 -left-20" />
        <div className="liquid-orb-pink top-1/3 -right-32" />
        <div className="liquid-orb-cyan -bottom-20 left-1/4" />
      </div>

      {/* Design System Header */}
      <header className="sticky top-0 z-40 bg-white/70 dark:bg-[#0B0B12]/80 backdrop-blur-2xl border-b border-black/[0.06] dark:border-white/10 px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7C5CFF] to-[#FF8FB8] flex items-center justify-center text-white font-bold text-base shadow-sm shadow-[#7C5CFF]/30">
            ✦
          </div>
          <div>
            <h1 className="font-headline-sm text-base font-semibold text-on-surface tracking-tight">
              WishCraft Design System
            </h1>
            <span className="font-label-uppercase text-[10px] text-primary font-semibold tracking-wider">
              GOOGLE STITCH SPECIFICATION • REACT + TS
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Viewport Simulation Mode */}
          <div className="hidden sm:inline-flex p-1 rounded-full liquid-glass border border-white/50 dark:border-white/10 gap-1 shadow-sm">
            <button
              type="button"
              onClick={() => setViewportMode('desktop')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all active:scale-95 ${viewportMode === 'desktop' ? 'bg-gradient-to-r from-[#7C5CFF] to-[#FF8FB8] text-white shadow-md shadow-[#7C5CFF]/30' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              🖥️ Full Desktop
            </button>
            <button
              type="button"
              onClick={() => setViewportMode('mobile')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all active:scale-95 ${viewportMode === 'mobile' ? 'bg-gradient-to-r from-[#7C5CFF] to-[#FF8FB8] text-white shadow-md shadow-[#7C5CFF]/30' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              📱 Mobile (390px)
            </button>
          </div>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            className="h-9 px-3.5 rounded-full liquid-glass border border-white/50 dark:border-white/10 text-xs font-semibold text-on-surface flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95 shadow-sm"
          >
            <span>{theme === 'light' ? '🌙' : '☀️'}</span>
            <span>{theme === 'light' ? 'Obsidian Tier' : 'Light Canvas'}</span>
          </button>

          <a
            href="/studio"
            className="h-9 px-4 rounded-full liquid-btn-primary text-xs font-semibold flex items-center gap-1 transition-all hover:scale-105 active:scale-95 text-white"
          >
            Studio App →
          </a>
        </div>
      </header>

      {/* Main Container */}
      <div className={`relative z-10 mx-auto p-6 md:p-10 transition-all duration-300 ${viewportMode === 'mobile' ? 'max-w-[420px] bg-black/5 dark:bg-white/5 my-6 rounded-[40px] shadow-2xl p-4' : 'max-w-7xl'}`}>
        
        {/* Navigation Tabs */}
        <div className="mb-10">
          <Tabs
            variant="segmented"
            tabs={[
              { id: 'editor', label: '🎨 Wish Editor & Plugins', badge: 'Editor' },
              { id: 'plugins', label: '🛍️ Plugin Store', badge: 'Store' },
              { id: 'review', label: '📋 Review Dialog (Statuses)', badge: 'Review' },
              { id: 'shell', label: '📱 Creator App Shell', badge: 'Shell' },
              { id: 'studio', label: '🚀 Creator Studio (Phase 1)', badge: 'Live' },
              { id: 'components', label: 'All UI Components', badge: 14 },
              { id: 'tokens', label: 'Design Tokens & Styles' },
              { id: 'references', label: 'Stitch Visual Compare' },
            ]}
            activeTab={activeTab}
            onChange={setActiveTab}
          />
        </div>

        {/* ================= SECTION 0: WISH EDITOR CANVAS & PLUGINS SHEET ================= */}
        {activeTab === 'editor' && (
          <div className="space-y-6">
            <div className="rounded-3xl overflow-hidden border border-outline-variant/30 shadow-2xl bg-surface h-[880px]">
              <WishEditor
                project={{
                  id: 'demo_anniversary_project',
                  creatorUid: 'mock_creator_1',
                  creatorEmail: 'creator@wishcraft.app',
                  title: 'qaz - Anniversary Keepsake',
                  occasion: 'anniversary',
                  status: 'draft',
                  priceInINR: 199,
                  totalSales: 42,
                  totalRevenue: 8358,
                  creatorEarnings: 6686,
                  viewsCount: 780,
                  thumbnailUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80',
                  designData: {
                    format: 'interactive_story',
                    theme: 'lavender-peach',
                    musicTrack: 'Acoustic Sunset',
                    pages: [
                      {
                        id: 'page_1',
                        title: 'Page 1',
                        pieces: [
                          {
                            id: 'piece_text_1',
                            type: 'letter',
                            content: {
                              body: 'Some people make the whole world feel softer. You’re one of them.'
                            }
                          },
                          {
                            id: 'piece_music_1',
                            type: 'music_player',
                            content: {
                              track: 'Acoustic Sunset'
                            }
                          }
                        ]
                      }
                    ]
                  },
                  createdAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                }}
                onBack={() => setActiveTab('shell')}
                onOpenPluginStore={() => setActiveTab('plugins')}
              />
            </div>
          </div>
        )}

        {/* ================= SECTION 0B: PLUGIN STORE PAGE ================= */}
        {activeTab === 'plugins' && (
          <div className="space-y-6">
            <div className="rounded-3xl overflow-hidden border border-outline-variant/30 shadow-2xl bg-surface">
              <PluginStorePage
                onBack={() => setActiveTab('editor')}
                onOpenInStudio={() => setActiveTab('editor')}
              />
            </div>
          </div>
        )}

        {/* ================= SECTION 0C: SUBMIT FOR REVIEW DIALOG & STATUSES ================= */}
        {activeTab === 'review' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-surface border border-outline-variant/30 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/20 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-on-surface">Submit for Review & Feedback Flow</h3>
                  <p className="text-xs text-on-surface-variant">
                    Test the complete editorial lifecycle: Pre-submission Checklist, In Review queue, Approved/Live in store, and Reviewer Feedback with Needs Changes.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="primary" size="sm" onClick={() => setIsDemoReviewOpen(true)}>
                    Launch Review Dialog
                  </Button>
                </div>
              </div>

              {/* Status Showcase Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* 1. In Review */}
                <Card variant="outlined" padding="md" className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-900">1. In Review State</span>
                    <StatusChip status="in_review" size="sm" />
                  </div>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Submitted by creator with target pricing. Shows queue position (#3) and expected turnaround (~2-4h).
                  </p>
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => {
                      setDemoReviewProject((p) => ({ ...p, status: 'in_review' }));
                      setIsDemoReviewOpen(true);
                    }}
                  >
                    Preview "In Review" View
                  </Button>
                </Card>

                {/* 2. Needs Changes */}
                <Card variant="outlined" padding="md" className="space-y-3 border-rose-300 bg-rose-50/20">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-900">2. Needs Changes State</span>
                    <StatusChip status="rejected" label="Needs Changes" size="sm" />
                  </div>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Reviewer feedback box with specific notes, checklist criteria audit, and "Resubmit for Review" workflow.
                  </p>
                  <Button
                    variant="outline"
                    size="xs"
                    className="border-rose-400 text-rose-700"
                    onClick={() => {
                      setDemoReviewProject((p) => ({ ...p, status: 'needs_changes' }));
                      setIsDemoReviewOpen(true);
                    }}
                  >
                    Preview "Needs Changes" View
                  </Button>
                </Card>

                {/* 3. Approved / Live */}
                <Card variant="outlined" padding="md" className="space-y-3 border-emerald-300 bg-emerald-50/20">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-900">3. Approved & Live State</span>
                    <StatusChip status="live" size="sm" />
                  </div>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Live marketplace URL, 80% creator revenue calculation, sales tracker, and direct store link.
                  </p>
                  <Button
                    variant="outline"
                    size="xs"
                    className="border-emerald-400 text-emerald-700"
                    onClick={() => {
                      setDemoReviewProject((p) => ({ ...p, status: 'published' }));
                      setIsDemoReviewOpen(true);
                    }}
                  >
                    Preview "Approved" View
                  </Button>
                </Card>
              </div>
            </div>

            {/* Live Dialog Demo */}
            <SubmitForReviewDialog
              isOpen={isDemoReviewOpen}
              onClose={() => setIsDemoReviewOpen(false)}
              project={demoReviewProject}
              onUpdateProjectStatus={(updated) => setDemoReviewProject(updated)}
            />
          </div>
        )}

        {/* ================= SECTION 0A: CREATOR APP SHELL (STITCH SPEC) ================= */}
        {activeTab === 'shell' && (
          <div className="space-y-6">
            <div className="rounded-3xl overflow-hidden border border-outline-variant/30 shadow-2xl bg-surface">
              <CreatorAppShell />
            </div>
          </div>
        )}

        {/* ================= SECTION 0B: LIVE CREATOR STUDIO APP (PHASE 1) ================= */}
        {activeTab === 'studio' && (
          <div className="space-y-6">
            <div className="rounded-3xl overflow-hidden border border-outline-variant/30 shadow-2xl bg-surface">
              <CreatorStudioApp />
            </div>
          </div>
        )}

        {/* ================= SECTION 1: ALL UI COMPONENTS ================= */}
        {activeTab === 'components' && (
          <div className="space-y-16">

            {/* 1. BUTTONS */}
            <section className="space-y-4">
              <div className="border-b border-black/5 dark:border-white/5 pb-2">
                <span className="font-label-uppercase text-xs font-semibold text-primary">01 / ACTION ELEMENTS</span>
                <h2 className="font-headline-md text-2xl font-semibold text-on-surface">Button Library</h2>
                <p className="font-body-sm text-xs text-on-surface-variant">Signature editorial gradient, electric blue solid, ghost white pill, obsidian dark, and icon actions.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="space-y-3">
                  <span className="font-label-uppercase text-[10px] text-outline">PRIMARY EDITORIAL GRADIENT</span>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button size="lg" variant="primary">Make It Live ✦</Button>
                    <Button size="md" variant="primary">Continue</Button>
                    <Button size="sm" variant="primary">Save</Button>
                  </div>
                </Card>

                <Card className="space-y-3">
                  <span className="font-label-uppercase text-[10px] text-outline">SOLID ELECTRIC BLUE</span>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button size="lg" variant="electric">Deploy Page</Button>
                    <Button size="md" variant="electric">Explore</Button>
                    <Button size="sm" variant="electric">Copy Link</Button>
                  </div>
                </Card>

                <Card className="space-y-3">
                  <span className="font-label-uppercase text-[10px] text-outline">SECONDARY / GHOST WHITE PILL</span>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button size="lg" variant="secondary">Preview Mode</Button>
                    <Button size="md" variant="secondary">Cancel</Button>
                    <Button size="sm" variant="secondary">Details</Button>
                  </div>
                </Card>

                <Card variant="obsidian" className="space-y-3">
                  <span className="font-label-uppercase text-[10px] text-white/50">OBSIDIAN CONTRAST TIER PILL</span>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button size="lg" variant="obsidian">Withdraw to Bank</Button>
                    <Button size="md" variant="obsidian">Canvas Options</Button>
                    <Button size="sm" variant="obsidian">Inspect</Button>
                  </div>
                </Card>

                <Card className="space-y-3">
                  <span className="font-label-uppercase text-[10px] text-outline">LOADING &amp; ICON BUTTONS</span>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary" isLoading>Processing</Button>
                    <Button variant="icon" title="Visibility">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </Button>
                    <Button variant="icon" title="Edit">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </Button>
                    <Button variant="danger" size="sm">Delete</Button>
                  </div>
                </Card>
              </div>
            </section>

            {/* 2. CHIPS & STATUS BADGES */}
            <section className="space-y-4">
              <div className="border-b border-black/5 dark:border-white/5 pb-2">
                <span className="font-label-uppercase text-xs font-semibold text-primary">02 / TAXONOMY &amp; STATUS</span>
                <h2 className="font-headline-md text-2xl font-semibold text-on-surface">Chips &amp; Status Badges</h2>
                <p className="font-body-sm text-xs text-on-surface-variant">Status indicators matching Stitch specifications and selectable category filter pills.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="space-y-4">
                  <span className="font-label-uppercase text-[10px] text-outline">STATUS BADGES (MICRO-PILL 11PX)</span>
                  <div className="flex flex-wrap gap-2.5">
                    <StatusChip status="published" label="Published" />
                    <StatusChip status="under_review" label="In Review" />
                    <StatusChip status="draft" label="Draft" />
                    <StatusChip status="completed" label="Completed" />
                    <StatusChip status="pending" label="Pending Clearance" />
                    <StatusChip status="pro" label="Artisan Pro" />
                  </div>
                </Card>

                <Card className="space-y-4">
                  <span className="font-label-uppercase text-[10px] text-outline">SELECTABLE FILTER CHIPS</span>
                  <div className="flex flex-wrap gap-2">
                    {['All', 'Birthday', 'Anniversary', 'Love Letters', 'Vault Gates', 'Memories'].map((cat) => (
                      <FilterChip
                        key={cat}
                        active={filterActive === cat.toLowerCase()}
                        onClick={() => setFilterActive(cat.toLowerCase())}
                        count={cat === 'All' ? 42 : Math.floor(cat.length * 3.5)}
                      >
                        {cat}
                      </FilterChip>
                    ))}
                  </div>
                </Card>
              </div>
            </section>

            {/* 3. METRIC CARDS & OBSIDIAN CONTRAST TIER */}
            <section className="space-y-4">
              <div className="border-b border-black/5 dark:border-white/5 pb-2">
                <span className="font-label-uppercase text-xs font-semibold text-primary">03 / METRICS &amp; CONTRAST</span>
                <h2 className="font-headline-md text-2xl font-semibold text-on-surface">Metric Cards &amp; Obsidian Glass Tier</h2>
                <p className="font-body-sm text-xs text-on-surface-variant">Oversized Geist numerals with hairline rim-light borders and subtle ambient radial glows.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard
                  variant="obsidian"
                  label="AVAILABLE BALANCE"
                  value="₹84,250"
                  subValue=".00"
                  delta="18.4%"
                  deltaPositive={true}
                  footnote="Verified Instant • Settled via UPI Treasury"
                />

                <MetricCard
                  variant="default"
                  label="GROSS REVENUE (100%)"
                  value="₹1,05,312"
                  delta="12.2%"
                  deltaPositive={true}
                  footnote="Total volume across published templates"
                />

                <MetricCard
                  variant="default"
                  label="CREATOR SHARE (80%)"
                  value="₹84,250"
                  delta="18.4%"
                  deltaPositive={true}
                  footnote="Direct UPI payout eligibility enabled"
                />

                <MetricCard
                  variant="default"
                  label="WISHCRAFT FEE (20%)"
                  value="₹21,062"
                  footnote="Cloud hosting, security, and rendering engine"
                />
              </div>
            </section>

            {/* 4. PROJECT CARDS & MARKETPLACE TEMPLATE CARDS */}
            <section className="space-y-4">
              <div className="border-b border-black/5 dark:border-white/5 pb-2">
                <span className="font-label-uppercase text-xs font-semibold text-primary">04 / CREATOR WORKSPACE CARDS</span>
                <h2 className="font-headline-md text-2xl font-semibold text-on-surface">Project &amp; Marketplace Cards</h2>
                <p className="font-body-sm text-xs text-on-surface-variant">Hover transitions, verified creator avatars, pricing tags in INR, and action overlays.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <ProjectCard
                  id="proj_01"
                  title="Royal Velvet Birthday Wish"
                  status="published"
                  views={2410}
                  sales={34}
                  updatedAt="Edited 2h ago"
                  onPreview={() => alert('Previewing Royal Velvet')}
                  onEdit={() => alert('Editing Royal Velvet')}
                  onMore={() => alert('Options for Royal Velvet')}
                />

                <ProjectCard
                  id="proj_02"
                  title="Midnight Obsidian Anniversary"
                  status="under_review"
                  views={890}
                  sales={18}
                  updatedAt="Edited Yesterday"
                  onPreview={() => alert('Previewing Obsidian')}
                  onEdit={() => alert('Editing Obsidian')}
                  onMore={() => alert('Options for Obsidian')}
                />

                <MarketplaceCard
                  id="tmpl_01"
                  title="Liquid Velvet Masterpiece"
                  description="Ultra-luxury liquid glass panels, biometric fingerprint scanner, 3D stardust heart, and metallic foil scratch reveals."
                  priceInINR={299}
                  creatorName="Yash Jare"
                  creatorAvatar="Y"
                  rating={4.98}
                  salesCount={340}
                  onPreview={() => alert('Preview Marketplace Template')}
                  onClone={() => alert('Purchasing/Cloning for ₹299')}
                />
              </div>
            </section>

            {/* 5. SHEET & MODAL TRIGGERS */}
            <section className="space-y-4">
              <div className="border-b border-black/5 dark:border-white/5 pb-2">
                <span className="font-label-uppercase text-xs font-semibold text-primary">05 / OVERLAYS &amp; SHEETS</span>
                <h2 className="font-headline-md text-2xl font-semibold text-on-surface">Sheet &amp; Modal Overlays</h2>
                <p className="font-body-sm text-xs text-on-surface-variant">Responsive Sheet: acts as a sliding bottom sheet on mobile and transforms gracefully into a dialog modal on desktop.</p>
              </div>

              <Card className="flex flex-wrap items-center gap-4 p-8">
                <Button variant="primary" onClick={() => setIsSheetOpen(true)}>
                  Open Responsive Sheet (Bottom Sheet on Mobile)
                </Button>

                <Button variant="secondary" onClick={() => setIsModalOpen(true)}>
                  Open Centered Modal Dialog
                </Button>
              </Card>

              {/* Sheet Instance */}
              <Sheet
                isOpen={isSheetOpen}
                onClose={() => setIsSheetOpen(false)}
                title="Create New Wish Design"
                description="Choose a starting point for your next bespoke digital celebration."
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-4 rounded-2xl bg-surface-container hover:bg-surface-container-high transition-colors cursor-pointer border border-black/5 dark:border-white/5 space-y-1">
                    <span className="text-2xl">✨</span>
                    <h4 className="font-headline-sm text-sm font-semibold text-on-surface">Start from Blank</h4>
                    <p className="text-xs text-on-surface-variant">Empty canvas with phone frame and drag-and-drop starter blocks.</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-surface-container hover:bg-surface-container-high transition-colors cursor-pointer border border-black/5 dark:border-white/5 space-y-1">
                    <span className="text-2xl">💎</span>
                    <h4 className="font-headline-sm text-sm font-semibold text-on-surface">Use Curated Template</h4>
                    <p className="text-xs text-on-surface-variant">Clone a flagship design like Royal Velvet or Liquid Glass.</p>
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <Button variant="secondary" onClick={() => setIsSheetOpen(false)}>
                    Close Sheet
                  </Button>
                </div>
              </Sheet>

              {/* Modal Instance */}
              <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Submit Design for Marketplace Review"
                description="Once approved by admin, your design will be listed on the Curated Marketplace for creators to buy."
                primaryAction={{
                  label: "Submit Design",
                  onClick: () => {
                    alert('Submitted for review!');
                    setIsModalOpen(false);
                  }
                }}
                secondaryAction={{
                  label: "Cancel",
                  onClick: () => setIsModalOpen(false)
                }}
              >
                <div className="space-y-3 text-sm">
                  <Input
                    label="Listing Title"
                    defaultValue="Royal Velvet Birthday Wish"
                  />
                  <Input
                    label="License Price (₹ INR)"
                    defaultValue="99"
                    helperText="Creators receive 80% of every sale (₹79.20 net payout)."
                  />
                  <Textarea
                    label="Submission Notes for Reviewer"
                    placeholder="Describe interactive pieces, custom music, or celebratory theme..."
                  />
                </div>
              </Modal>
            </section>

            {/* 6. TOPBAR, SIDEBAR & BOTTOM TAB BAR */}
            <section className="space-y-4">
              <div className="border-b border-black/5 dark:border-white/5 pb-2">
                <span className="font-label-uppercase text-xs font-semibold text-primary">06 / APPLICATION SHELL &amp; NAVIGATION</span>
                <h2 className="font-headline-md text-2xl font-semibold text-on-surface">TopBar, Sidebar &amp; BottomTabBar</h2>
                <p className="font-body-sm text-xs text-on-surface-variant">The unified responsive chrome for desktop workstations and mobile handhelds.</p>
              </div>

              {/* TopBar Display */}
              <div className="rounded-[24px] overflow-hidden border border-black/10 dark:border-white/10 shadow-level-2">
                <TopBar
                  title="Royal Velvet Birthday Wish"
                  autoSaveStatus="saved"
                  currentDevice={activeDeviceToggle}
                  onDeviceChange={setActiveDeviceToggle}
                  onPreview={() => alert('Opening recipient interactive preview')}
                  onSubmitReview={() => setIsModalOpen(true)}
                  onBack={() => alert('Navigating back')}
                />
              </div>

              {/* Sidebar Display */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4">
                <div className="h-[640px] rounded-[24px] overflow-hidden border border-black/10 dark:border-white/10 shadow-level-2">
                  <Sidebar
                    activeId={activeSidebarNav}
                    onSelect={setActiveSidebarNav}
                  />
                </div>

                <div className="lg:col-span-2 space-y-4">
                  <Card className="p-6">
                    <h3 className="font-headline-sm text-lg font-semibold text-on-surface mb-2">
                      Navigation Architecture
                    </h3>
                    <p className="font-body-sm text-sm text-on-surface-variant leading-relaxed mb-4">
                      The navigation adapts automatically between form factors. On desktop (1200px+), the fixed 260px left sidebar anchors the creator workspace. On mobile (&lt;768px), the interface transitions to the fixed 64px bottom tab bar with an elevated center action button.
                    </p>

                    <div className="p-4 rounded-2xl bg-surface-container text-xs space-y-2">
                      <div className="flex justify-between">
                        <span className="font-semibold text-on-surface">Selected Sidebar Route:</span>
                        <span className="font-mono text-primary uppercase">{activeSidebarNav}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold text-on-surface">Selected Device Viewport:</span>
                        <span className="font-mono text-secondary uppercase">{activeDeviceToggle}</span>
                      </div>
                    </div>
                  </Card>

                  {/* Simulated Mobile BottomTabBar */}
                  <Card className="p-6 relative overflow-hidden">
                    <h4 className="font-label-uppercase text-xs text-outline mb-2">MOBILE BOTTOM TAB BAR PREVIEW</h4>
                    <div className="relative h-20 bg-surface-container rounded-2xl overflow-hidden flex items-end">
                      <BottomTabBar
                        activeId={activeBottomTab}
                        onChange={setActiveBottomTab}
                        className="relative"
                      />
                    </div>
                  </Card>
                </div>
              </div>
            </section>

            {/* 7. FORM INPUTS & TOGGLES */}
            <section className="space-y-4">
              <div className="border-b border-black/5 dark:border-white/5 pb-2">
                <span className="font-label-uppercase text-xs font-semibold text-primary">07 / INPUT CONTROLS</span>
                <h2 className="font-headline-md text-2xl font-semibold text-on-surface">Form Controls &amp; Inputs</h2>
                <p className="font-body-sm text-xs text-on-surface-variant">48px ergonomic inputs, focus rings, leading icons, textareas, and smooth toggle switches.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="space-y-4">
                  <Input
                    label="Project Title"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    helperText="Displayed in the recipient's browser tab and meta card."
                  />

                  <Input
                    label="Search Marketplace Templates"
                    placeholder="Search romantic, birthday, luxury..."
                    leftIcon={(
                      <svg className="w-5 h-5 text-outline" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    )}
                  />

                  <Input
                    label="Custom Webhook URL"
                    placeholder="https://yourdomain.com/webhook"
                    error="Invalid URL format. Please start with https://"
                  />
                </Card>

                <Card className="space-y-5">
                  <Textarea
                    label="Recipient Dedication Letter"
                    defaultValue="Every moment with you has been an unforgettable blessing. Here is to celebrating our forever journey together."
                    rows={4}
                    helperText="Supports live preview in the center mobile stage."
                  />

                  <div className="pt-2 space-y-4 border-t border-black/5 dark:border-white/5">
                    <Toggle
                      checked={toggleState1}
                      onChange={setToggleState1}
                      label="Autoplay Background Score"
                      description="Music begins playing automatically after visitor's first tap."
                    />

                    <Toggle
                      checked={toggleState2}
                      onChange={setToggleState2}
                      label="Watermark Removal"
                      description="Unlocks clean branding on published recipient links."
                    />
                  </div>
                </Card>
              </div>
            </section>

            {/* 8. CHART WRAPPER & DATA TABLE */}
            <section className="space-y-4">
              <div className="border-b border-black/5 dark:border-white/5 pb-2">
                <span className="font-label-uppercase text-xs font-semibold text-primary">08 / DATA &amp; LEDGER</span>
                <h2 className="font-headline-md text-2xl font-semibold text-on-surface">Revenue Velocity Chart &amp; Responsive Ledger</h2>
                <p className="font-body-sm text-xs text-on-surface-variant">The 80/20 revenue split ledger transforms from a structured table on desktop to stacked cards on mobile.</p>
              </div>

              <ChartWrapper />

              <div className="pt-4">
                <DataTable
                  onRowClick={(tx) => alert(`Selected transaction: ${tx.id} (${tx.designName})`)}
                />
              </div>
            </section>

            {/* 9. EMPTY STATE */}
            <section className="space-y-4">
              <div className="border-b border-black/5 dark:border-white/5 pb-2">
                <span className="font-label-uppercase text-xs font-semibold text-primary">09 / PLACEHOLDERS</span>
                <h2 className="font-headline-md text-2xl font-semibold text-on-surface">Empty State Component</h2>
                <p className="font-body-sm text-xs text-on-surface-variant">Graceful fallback state for empty project lists, draft drawers, or transaction histories.</p>
              </div>

              <EmptyState
                title="No Wish Designs Created Yet"
                description="Start crafting your first interactive keepsake with falling rose petals, secret scratch reveals, and custom audio."
                actionLabel="+ Create Your First Wish"
                onAction={() => setIsSheetOpen(true)}
              />
            </section>

          </div>
        )}

        {/* ================= SECTION 2: DESIGN TOKENS & STYLES ================= */}
        {activeTab === 'tokens' && (
          <div className="space-y-12">
            <Card className="p-8 space-y-6">
              <div>
                <span className="font-label-uppercase text-xs font-semibold text-primary">COLOR ARCHITECTURE</span>
                <h3 className="font-headline-md text-xl font-semibold text-on-surface mt-1">Palette Hierarchy &amp; Semantic Roles</h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs font-mono">
                <div className="space-y-2">
                  <div className="h-16 rounded-2xl bg-surface border border-black/10 dark:border-white/10 shadow-sm" />
                  <div className="font-bold">surface</div>
                  <div className="text-outline">#FAFAFB</div>
                </div>

                <div className="space-y-2">
                  <div className="h-16 rounded-2xl bg-primary shadow-sm" />
                  <div className="font-bold text-primary">primary</div>
                  <div className="text-outline">#0058BE / #1A7CFF</div>
                </div>

                <div className="space-y-2">
                  <div className="h-16 rounded-2xl bg-secondary shadow-sm" />
                  <div className="font-bold text-secondary">secondary</div>
                  <div className="text-outline">#5E39E0 / #7C5CFF</div>
                </div>

                <div className="space-y-2">
                  <div className="h-16 rounded-2xl bg-tertiary shadow-sm" />
                  <div className="font-bold text-tertiary">tertiary</div>
                  <div className="text-outline">#983B61 / #FF8FB8</div>
                </div>

                <div className="space-y-2">
                  <div className="h-16 rounded-2xl bg-[#0B0B12] border border-white/20 shadow-sm" />
                  <div className="font-bold">obsidian</div>
                  <div className="text-outline">#0B0B12</div>
                </div>

                <div className="space-y-2">
                  <div className="h-16 rounded-2xl bg-gradient-to-r from-secondary to-tertiary shadow-cta-glow" />
                  <div className="font-bold">gradient</div>
                  <div className="text-outline">Violet to Rose</div>
                </div>
              </div>
            </Card>

            <Card className="p-8 space-y-6">
              <div>
                <span className="font-label-uppercase text-xs font-semibold text-primary">TYPOGRAPHY SPECIFICATION</span>
                <h3 className="font-headline-md text-xl font-semibold text-on-surface mt-1">Scale &amp; Tracking Discipline</h3>
              </div>

              <div className="space-y-6">
                <div className="border-b border-black/5 dark:border-white/5 pb-4">
                  <span className="font-label-uppercase text-[11px] text-outline">display-numeral (Geist 52px / -0.04em)</span>
                  <div className="font-display-numeral text-5xl font-semibold text-on-surface mt-1 select-all">
                    ₹84,250<span className="text-headline-lg font-headline-lg opacity-70">.00</span>
                  </div>
                </div>

                <div className="border-b border-black/5 dark:border-white/5 pb-4">
                  <span className="font-label-uppercase text-[11px] text-outline">headline-lg (Geist 36px / -0.025em)</span>
                  <div className="font-headline-lg text-3xl font-semibold text-on-surface mt-1">
                    Creator Earnings &amp; Direct UPI Payouts
                  </div>
                </div>

                <div className="border-b border-black/5 dark:border-white/5 pb-4">
                  <span className="font-label-uppercase text-[11px] text-outline">body-lg &amp; body-md (Inter 18px / 15px)</span>
                  <p className="font-body-lg text-base text-on-surface mt-1 max-w-2xl leading-relaxed">
                    WishCraft combines high-end digital craft with precision engineering. Creators design immersive celebration websites, receive 80% revenue split, and withdraw instantly.
                  </p>
                </div>

                <div>
                  <span className="font-label-uppercase text-[11px] text-outline">label-uppercase (Geist 11px / +0.12em)</span>
                  <div className="font-label-uppercase text-xs font-semibold text-primary mt-1 tracking-widest">
                    VERIFIED INSTANT SETTLEMENT • UPDATED REAL-TIME
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* ================= SECTION 3: STITCH VISUAL COMPARE ================= */}
        {activeTab === 'references' && (
          <div className="space-y-8">
            <Card className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <span className="font-label-uppercase text-xs font-semibold text-primary">VISUAL SOURCE OF TRUTH</span>
                  <h3 className="font-headline-md text-xl font-semibold text-on-surface mt-1">
                    Stitch Export Comparison Reference
                  </h3>
                  <p className="font-body-sm text-xs text-on-surface-variant">Compare our React + TypeScript components against the original Stitch PNG captures.</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {Object.entries(screenshots).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedScreenshot(key)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${selectedScreenshot === key ? 'bg-primary text-white font-semibold' : 'bg-surface-container text-on-surface-variant hover:text-on-surface'}`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Display Comparison Frame */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                {/* 1. Stitch Export Screenshot */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-on-surface">Original Google Stitch PNG</span>
                    <span className="font-mono text-outline">{screenshots[selectedScreenshot].form} View</span>
                  </div>
                  <div className="rounded-[24px] overflow-hidden border border-black/10 dark:border-white/10 bg-surface-container max-h-[750px] overflow-y-auto">
                    <img
                      src={screenshots[selectedScreenshot].path}
                      alt={screenshots[selectedScreenshot].title}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>

                {/* 2. Corresponding React UI Component */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-primary">Live React + TypeScript Component</span>
                    <span className="font-mono text-emerald-500 font-bold">100% Visual Fidelity</span>
                  </div>

                  <div className="rounded-[24px] overflow-hidden border border-black/10 dark:border-white/10 p-4 bg-surface space-y-6 max-h-[750px] overflow-y-auto">
                    {selectedScreenshot === 'earnings_desktop' && (
                      <div className="space-y-6">
                        <MetricCard
                          variant="obsidian"
                          label="AVAILABLE BALANCE"
                          value="₹84,250"
                          subValue=".00"
                          delta="18.4%"
                          footnote="Settled via Instant Treasury • updated 3m ago"
                        />
                        <ChartWrapper />
                        <DataTable />
                      </div>
                    )}

                    {selectedScreenshot === 'dashboard' && (
                      <div className="space-y-6">
                        <MetricCard
                          variant="obsidian"
                          label="TOTAL REVENUE VOLUME"
                          value="₹48,290"
                          subValue=".00"
                          footnote="Settled via instant treasury • updated 3m ago"
                        />
                        <div className="flex gap-3">
                          <Button variant="primary" className="flex-1">+ New Wish</Button>
                          <Button variant="secondary" className="flex-1">Share Link</Button>
                        </div>
                        <ProjectCard
                          id="dash_p1"
                          title="Royal Velvet Birthday Wish"
                          status="published"
                          views={2410}
                          sales={34}
                        />
                      </div>
                    )}

                    {selectedScreenshot === 'my_designs' && (
                      <div className="space-y-6">
                        <div className="flex gap-2">
                          <FilterChip active count={12}>All</FilterChip>
                          <FilterChip count={4}>Published</FilterChip>
                          <FilterChip count={8}>Draft</FilterChip>
                        </div>
                        <ProjectCard
                          id="my_p1"
                          title="Royal Velvet Birthday Wish"
                          status="published"
                          views={2410}
                          sales={34}
                        />
                        <ProjectCard
                          id="my_p2"
                          title="Midnight Obsidian Anniversary"
                          status="draft"
                          views={120}
                          sales={0}
                        />
                      </div>
                    )}

                    {selectedScreenshot === 'new_sheet' && (
                      <div className="p-6 rounded-[28px] bg-surface-container-lowest border border-black/10 dark:border-white/10 shadow-level-3 space-y-4">
                        <div className="w-12 h-1.5 rounded-full bg-outline-variant/60 mx-auto" />
                        <h3 className="font-headline-md text-xl font-semibold text-on-surface">Create New Wish</h3>
                        <p className="text-xs text-on-surface-variant">Choose your starting flow</p>
                        <div className="space-y-3">
                          <Button variant="primary" className="w-full">Start Blank Canvas</Button>
                          <Button variant="secondary" className="w-full">Browse Curated Templates</Button>
                        </div>
                      </div>
                    )}

                    {selectedScreenshot === 'home' && (
                      <div className="space-y-4">
                        <Input
                          placeholder="Search wish templates..."
                          leftIcon={<span>🔍</span>}
                        />
                        <MarketplaceCard
                          id="home_m1"
                          title="Royal Velvet Birthday Wish"
                          description="Handcrafted cinematic keepsake featuring liquid glass and stardust particles."
                          priceInINR={99}
                          rating={4.9}
                          salesCount={240}
                        />
                      </div>
                    )}

                    {selectedScreenshot === 'studio_editor' && (
                      <div className="space-y-4">
                        <TopBar
                          title="Royal Velvet Birthday Wish"
                          currentDevice="phone"
                        />
                        <Card className="p-8 text-center bg-surface-container-low">
                          <span className="text-3xl">📱</span>
                          <h4 className="font-headline-sm text-sm font-semibold mt-2">Center Phone 390 Stage</h4>
                          <p className="text-xs text-on-surface-variant mt-1">Direct reactive DOM rendering frame.</p>
                        </Card>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

      </div>
    </div>
  );
};

export default DesignSystemPreview;
