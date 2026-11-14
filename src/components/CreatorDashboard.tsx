import React from 'react';
import { CreatorProject } from '../types/project';
import { StatusChip } from '../../ui/Chip';
import { Button } from '../../ui/Button';

interface CreatorDashboardProps {
  projects: CreatorProject[];
  metrics: {
    totalRevenueINR: number;
    creatorEarningsINR: number;
    activePagesCount: number;
    avgConversionRate: number;
  };
  onOpenNewDesign: () => void;
  onOpenStudio: (project: CreatorProject) => void;
  onNavigateToTab: (tab: 'dashboard' | 'designs' | 'explore' | 'earnings') => void;
}

export const CreatorDashboard: React.FC<CreatorDashboardProps> = ({
  projects,
  metrics,
  onOpenNewDesign,
  onOpenStudio,
  onNavigateToTab
}) => {
  const flagship = projects[0];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Top Header & Studio Status */}
      <section className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              Studio Live
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-on-surface tracking-tight font-display-hero">
            Welcome back, Creator
          </h2>
        </div>

        <Button
          variant="primary"
          onClick={onOpenNewDesign}
          className="shadow-lg shadow-primary/20"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>New Wish</span>
        </Button>
      </section>

      {/* Obsidian Hero Metric Card */}
      <section className="relative overflow-hidden rounded-[24px] bg-[#0B0B12] text-white p-6 md:p-8 shadow-xl shadow-secondary/5 border border-white/10">
        {/* Prismatic Ambient Glows */}
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br from-secondary/30 via-primary/20 to-transparent blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-12 w-44 h-44 rounded-full bg-gradient-to-tr from-tertiary/20 via-secondary/10 to-transparent blur-2xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col space-y-5">
          {/* Micro Label & Trend Pill */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-widest text-outline-variant uppercase">
              NET STUDIO REVENUE
            </span>
            <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/20 text-primary-fixed-dim border border-primary/30">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              <span className="text-xs font-semibold">+24.8%</span>
            </div>
          </div>

          {/* Hero Numeral in INR */}
          <div>
            <div className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-none font-display-numeral">
              ₹{metrics.creatorEarningsINR.toLocaleString('en-IN')}
              <span className="text-white/40 font-light text-xl md:text-2xl">.00</span>
            </div>
            <p className="text-xs text-outline-variant mt-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Settled via instant treasury • 80% creator payout share
            </p>
          </div>

          {/* Secondary Split Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-2">
            <div className="flex flex-col p-3.5 rounded-xl bg-white/[0.04] border border-white/5">
              <span className="text-[10px] font-semibold tracking-wider text-outline-variant uppercase">
                Active Pages
              </span>
              <span className="text-xl font-bold text-white mt-1">
                {metrics.activePagesCount}
              </span>
            </div>

            <div className="flex flex-col p-3.5 rounded-xl bg-white/[0.04] border border-white/5">
              <span className="text-[10px] font-semibold tracking-wider text-outline-variant uppercase">
                Avg. Conversion
              </span>
              <span className="text-xl font-bold text-white mt-1">
                {metrics.avgConversionRate}%
              </span>
            </div>

            <div className="col-span-2 md:col-span-1 flex flex-col p-3.5 rounded-xl bg-white/[0.04] border border-white/5">
              <span className="text-[10px] font-semibold tracking-wider text-outline-variant uppercase">
                Total Impressions
              </span>
              <span className="text-xl font-bold text-white mt-1">
                {projects.reduce((sum, p) => sum + (p.viewsCount || 0), 0).toLocaleString()}
              </span>
            </div>
          </div>

          {/* Action Trigger */}
          <button
            onClick={() => onNavigateToTab('earnings')}
            className="w-full flex items-center justify-between px-4 py-3 rounded-full bg-white/[0.08] hover:bg-white/[0.14] transition-colors text-white mt-1 text-sm font-medium"
          >
            <span>View Payout Insights & UPI Ledger</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* Flagship Craft Showcase */}
      {flagship && (
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
              FLAGSHIP CRAFT
            </span>
            <button
              onClick={() => onNavigateToTab('designs')}
              className="text-xs text-primary font-medium hover:underline"
            >
              Manage all ({projects.length})
            </button>
          </div>

          <div className="rounded-[24px] bg-surface-container-lowest p-5 md:p-6 shadow-[0_4px_24px_-4px_rgba(13,14,21,0.06)] border border-outline-variant/30 space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <StatusChip status={flagship.status} />
                  <span className="text-[11px] text-on-surface-variant uppercase tracking-wider font-semibold">
                    {flagship.occasion}
                  </span>
                </div>
                <h3 className="text-lg md:text-xl font-semibold text-on-surface">
                  {flagship.title}
                </h3>
              </div>

              <Button
                variant="secondary"
                size="sm"
                onClick={() => onOpenStudio(flagship)}
              >
                <span className="material-symbols-outlined text-[16px]">edit</span>
                <span>Open Studio</span>
              </Button>
            </div>

            {/* Visual Preview Stage */}
            <div className="relative w-full h-48 md:h-56 rounded-2xl overflow-hidden bg-gradient-to-br from-secondary via-primary-container to-tertiary flex items-center justify-center p-6 text-white group cursor-pointer"
                 onClick={() => onOpenStudio(flagship)}>
              {flagship.thumbnailUrl && (
                <img
                  src={flagship.thumbnailUrl}
                  alt={flagship.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-105 transition-transform duration-500"
                />
              )}
              <div className="relative z-10 text-center space-y-2 bg-black/40 backdrop-blur-md p-4 rounded-xl border border-white/20">
                <span className="material-symbols-outlined text-3xl">brush</span>
                <p className="text-xs font-semibold tracking-wide uppercase">Click to Edit in 3-Column Studio</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 border-t border-outline-variant/20 text-center">
              <div>
                <div className="text-[11px] text-on-surface-variant uppercase">Views</div>
                <div className="text-base font-semibold text-on-surface">{flagship.viewsCount.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-[11px] text-on-surface-variant uppercase">Sales</div>
                <div className="text-base font-semibold text-on-surface">{flagship.totalSales}</div>
              </div>
              <div>
                <div className="text-[11px] text-on-surface-variant uppercase">Earnings (80%)</div>
                <div className="text-base font-semibold text-primary">₹{flagship.creatorEarnings.toLocaleString('en-IN')}</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Recent Wish Designs */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
            RECENT CRAFTS
          </span>
          <button
            onClick={() => onNavigateToTab('designs')}
            className="text-xs text-primary font-medium hover:underline"
          >
            View all
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.slice(1, 5).map((project) => (
            <div
              key={project.id}
              className="p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 hover:border-outline-variant/60 transition-all flex items-center justify-between group shadow-sm hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-surface-container overflow-hidden shrink-0">
                  {project.thumbnailUrl ? (
                    <img src={project.thumbnailUrl} alt={project.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-primary font-bold">W</div>
                  )}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <StatusChip status={project.status} />
                    <span className="text-[11px] text-on-surface-variant capitalize">
                      {project.occasion}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => onOpenStudio(project)}
                className="opacity-80 group-hover:opacity-100"
              >
                <span>Edit</span>
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
