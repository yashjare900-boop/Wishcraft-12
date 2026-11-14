import React from 'react';
import { useProjects } from '../hooks/useProjects';
import { CreatorProject } from '../types/schema';

interface OverviewScreenProps {
  onNewDesign: () => void;
  onOpenStudio?: (project: CreatorProject) => void;
  onNavigateTab: (tab: 'overview' | 'designs' | 'earnings' | 'referrals' | 'more') => void;
}

export const OverviewScreen: React.FC<OverviewScreenProps> = ({
  onNewDesign,
  onOpenStudio,
  onNavigateTab
}) => {
  const { projects, counts, loading } = useProjects('all');
  const flagship = projects[0];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 pb-16">
      {/* ================= GREETING & LIVE STATUS ================= */}
      <section className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container-high w-fit mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            <span className="text-[11px] font-semibold text-primary font-label-sm">Studio Live</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-on-surface tracking-tight font-display-hero">
            Good evening, Elena
          </h2>
        </div>

        <button
          onClick={onNewDesign}
          className="h-10 px-5 rounded-full bg-gradient-to-r from-[#7C5CFF] via-[#8B6BFF] to-[#FF8FB8] text-white font-semibold text-xs flex items-center gap-1.5 shadow-[0_4px_18px_rgba(124,92,255,0.35)] hover:shadow-[0_6px_22px_rgba(124,92,255,0.5)] hover:scale-[1.03] active:scale-[0.98] transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>New Wish</span>
        </button>
      </section>

      {/* ================= OBSIDIAN HERO METRIC CARD (STITCH EXACT) ================= */}
      <section className="relative overflow-hidden rounded-[24px] bg-[#0B0B12] text-white p-6 md:p-8 shadow-xl shadow-secondary/5 border border-white/10">
        {/* Prismatic Ambient Glow */}
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br from-secondary/30 via-primary/20 to-transparent blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-12 w-44 h-44 rounded-full bg-gradient-to-tr from-tertiary/20 via-secondary/10 to-transparent blur-2xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col space-y-5">
          {/* Metric Micro Label */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-wider text-outline-variant uppercase font-label-uppercase">
              NET STUDIO REVENUE
            </span>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/20 text-primary-fixed-dim border border-primary/30">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              <span className="text-xs font-semibold">+24.8%</span>
            </div>
          </div>

          {/* Hero Numeral in INR */}
          <div>
            <div className="text-4xl md:text-5xl font-semibold tracking-tight text-white leading-none font-display-numeral">
              ₹48,290<span className="text-white/40 font-light text-2xl">.00</span>
            </div>
            <p className="text-xs text-outline-variant mt-1.5">
              Settled via instant treasury • 80% creator payout share • updated 3m ago
            </p>
          </div>

          {/* Secondary Data Split */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-1">
            <div className="flex flex-col p-3 rounded-xl bg-white/[0.04] border border-white/5">
              <span className="text-[10px] font-semibold text-outline-variant uppercase">Active Pages</span>
              <span className="text-xl font-bold text-white mt-0.5">{counts.live + counts.review}</span>
            </div>
            <div className="flex flex-col p-3 rounded-xl bg-white/[0.04] border border-white/5">
              <span className="text-[10px] font-semibold text-outline-variant uppercase">Avg. Conversion</span>
              <span className="text-xl font-bold text-white mt-0.5">8.4%</span>
            </div>
            <div className="col-span-2 md:col-span-1 flex flex-col p-3 rounded-xl bg-white/[0.04] border border-white/5">
              <span className="text-[10px] font-semibold text-outline-variant uppercase">Drafts in Progress</span>
              <span className="text-xl font-bold text-white mt-0.5">{counts.drafts}</span>
            </div>
          </div>

          {/* Subtle Obsidian Action Pill */}
          <button
            onClick={() => onNavigateTab('earnings')}
            className="w-full flex items-center justify-between px-4 py-3 rounded-full bg-white/[0.08] hover:bg-white/[0.12] transition-colors text-white mt-1 text-xs md:text-sm font-medium"
          >
            <span>View Payout Insights & Bank Ledger</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* ================= FLAGSHIP CRAFT SHOWCASE (STITCH EXACT) ================= */}
      {flagship && (
        <section className="flex flex-col space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider font-label-uppercase">
              FLAGSHIP CRAFT
            </span>
            <button
              onClick={() => onNavigateTab('designs')}
              className="text-xs text-primary font-medium hover:underline"
            >
              Manage ({projects.length})
            </button>
          </div>

          <div className="rounded-[24px] bg-white dark:bg-[#10101A] p-5 md:p-6 shadow-[0_4px_24px_-4px_rgba(13,14,21,0.06)] border border-black/[0.08] dark:border-white/10 flex flex-col space-y-4">
            {/* Title & Live Status */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    Live & Wishing
                  </span>
                  <span className="text-[10.5px] uppercase font-semibold text-on-surface-variant tracking-wider">
                    Tier 1 Canvas
                  </span>
                </div>
                <h3 className="text-lg md:text-xl font-medium text-on-surface">
                  {flagship.title}
                </h3>
              </div>

              <button
                onClick={() => onOpenStudio?.(flagship)}
                className="px-4 py-1.5 rounded-full bg-surface-container hover:bg-surface-container-high transition-colors text-xs font-semibold text-on-surface flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px] text-primary">edit</span>
                <span>Open Studio</span>
              </button>
            </div>

            {/* Visual Preview Stage */}
            <div
              onClick={() => onOpenStudio?.(flagship)}
              className="relative w-full h-48 md:h-60 rounded-2xl overflow-hidden bg-gradient-to-br from-secondary via-primary-container to-tertiary flex items-center justify-center p-4 cursor-pointer group"
            >
              <img
                src={flagship.thumbnailUrl}
                alt={flagship.title}
                className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay group-hover:scale-105 transition-transform duration-500"
              />
              <div className="relative z-10 text-center space-y-2 bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-white">
                <span className="material-symbols-outlined text-3xl">brush</span>
                <p className="text-xs font-semibold uppercase tracking-wider">Click to Edit in 3-Column Studio</p>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 pt-1 border-t border-outline-variant/20 text-center">
              <div>
                <div className="text-[11px] text-on-surface-variant uppercase">Views</div>
                <div className="text-sm md:text-base font-semibold text-on-surface">{flagship.viewsCount.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-[11px] text-on-surface-variant uppercase">Sales</div>
                <div className="text-sm md:text-base font-semibold text-on-surface">{flagship.totalSales}</div>
              </div>
              <div>
                <div className="text-[11px] text-on-surface-variant uppercase">Creator Share (80%)</div>
                <div className="text-sm md:text-base font-semibold text-primary">₹{flagship.creatorEarnings.toLocaleString('en-IN')}</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= RECENT WISH DESIGNS ================= */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider font-label-uppercase">
            RECENT DESIGNS
          </span>
          <button
            onClick={() => onNavigateTab('designs')}
            className="text-xs text-primary font-medium hover:underline"
          >
            View all ({projects.length})
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {projects.slice(1, 5).map((project) => (
            <div
              key={project.id}
              className="p-3.5 rounded-2xl bg-white dark:bg-[#10101A] border border-black/[0.08] dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 transition-all flex items-center justify-between group shadow-sm hover:shadow-md cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-surface-container overflow-hidden shrink-0">
                  <img src={project.thumbnailUrl} alt={project.title} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs md:text-sm font-semibold text-on-surface truncate group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-on-surface-variant capitalize font-medium">
                      {project.occasion}
                    </span>
                    <span className="text-outline-variant">•</span>
                    <span className="text-[10px] text-primary font-semibold">
                      ₹{project.priceInINR}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onOpenStudio?.(project)}
                className="px-3 py-1.5 rounded-full hover:bg-surface-container text-xs font-semibold text-on-surface-variant group-hover:text-primary flex items-center gap-1"
              >
                <span>Edit</span>
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
