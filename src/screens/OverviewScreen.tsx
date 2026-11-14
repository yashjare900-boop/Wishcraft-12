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
          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800/80 w-fit mb-1.5 border border-black/5 dark:border-white/10">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">Studio Live</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Good evening, Elena
          </h2>
        </div>

        <button
          onClick={onNewDesign}
          className="h-10 px-5 rounded-full bg-gradient-to-r from-[#7C5CFF] via-[#8B6BFF] to-[#FF8FB8] text-white font-bold text-xs flex items-center gap-1.5 shadow-[0_4px_18px_rgba(124,92,255,0.35)] hover:shadow-[0_6px_22px_rgba(124,92,255,0.5)] hover:scale-[1.03] active:scale-[0.98] transition-all shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>New Wish</span>
        </button>
      </section>

      {/* ================= OBSIDIAN HERO METRIC CARD (STITCH EXACT) ================= */}
      <section className="relative overflow-hidden rounded-[24px] bg-[#0B0B12] text-white p-6 md:p-8 shadow-xl shadow-secondary/5 border border-white/10">
        {/* Prismatic Ambient Glow */}
        <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gradient-to-br from-[#7C5CFF]/30 via-primary/20 to-transparent blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-12 w-44 h-44 rounded-full bg-gradient-to-tr from-[#FF8FB8]/20 via-secondary/10 to-transparent blur-2xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col space-y-5">
          {/* Metric Micro Label */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wider text-zinc-300 uppercase">
              NET STUDIO REVENUE
            </span>
            <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-semibold text-xs">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              <span>+24.8%</span>
            </div>
          </div>

          {/* Hero Numeral in INR */}
          <div>
            <div className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-none">
              ₹48,290<span className="text-white/60 font-normal text-2xl">.00</span>
            </div>
            <p className="text-xs text-zinc-400 mt-1.5 font-medium">
              Settled via instant treasury • 80% creator payout share • updated 3m ago
            </p>
          </div>

          {/* Secondary Data Split */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-1">
            <div className="flex flex-col p-3 rounded-xl bg-white/[0.06] border border-white/10">
              <span className="text-[10px] font-semibold text-zinc-300 uppercase tracking-wider">Active Pages</span>
              <span className="text-xl font-bold text-white mt-0.5">{counts.live + counts.review}</span>
            </div>
            <div className="flex flex-col p-3 rounded-xl bg-white/[0.06] border border-white/10">
              <span className="text-[10px] font-semibold text-zinc-300 uppercase tracking-wider">Avg. Conversion</span>
              <span className="text-xl font-bold text-white mt-0.5">8.4%</span>
            </div>
            <div className="col-span-2 md:col-span-1 flex flex-col p-3 rounded-xl bg-white/[0.06] border border-white/10">
              <span className="text-[10px] font-semibold text-zinc-300 uppercase tracking-wider">Drafts in Progress</span>
              <span className="text-xl font-bold text-white mt-0.5">{counts.drafts}</span>
            </div>
          </div>

          {/* Subtle Obsidian Action Pill */}
          <button
            onClick={() => onNavigateTab('earnings')}
            className="w-full flex items-center justify-between px-4 py-3 rounded-full bg-white/[0.10] hover:bg-white/[0.16] transition-colors text-white mt-1 text-xs md:text-sm font-semibold border border-white/10"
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
            <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
              FLAGSHIP CRAFT
            </span>
            <button
              onClick={() => onNavigateTab('designs')}
              className="text-xs text-[#7C5CFF] font-semibold hover:underline"
            >
              Manage ({projects.length})
            </button>
          </div>

          <div className="rounded-[24px] bg-white dark:bg-[#10101A] p-5 md:p-6 shadow-sm border border-black/[0.08] dark:border-white/10 flex flex-col space-y-4">
            {/* Title & Live Status */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    Live & Wishing
                  </span>
                  <span className="text-[10.5px] uppercase font-bold text-zinc-600 dark:text-zinc-400 tracking-wider">
                    Tier 1 Canvas
                  </span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-zinc-900 dark:text-white">
                  {flagship.title}
                </h3>
              </div>

              <button
                onClick={() => onOpenStudio?.(flagship)}
                className="px-4 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors text-xs font-bold text-zinc-900 dark:text-white flex items-center gap-1.5 border border-black/5 dark:border-white/10"
              >
                <span className="material-symbols-outlined text-[16px] text-[#7C5CFF]">edit</span>
                <span>Open Studio</span>
              </button>
            </div>

            {/* Visual Preview Stage */}
            <div
              onClick={() => onOpenStudio?.(flagship)}
              className="relative w-full h-48 md:h-60 rounded-2xl overflow-hidden bg-gradient-to-br from-[#7C5CFF] via-primary to-[#FF8FB8] flex items-center justify-center p-4 cursor-pointer group shadow-inner"
            >
              <img
                src={flagship.thumbnailUrl}
                alt={flagship.title}
                className="absolute inset-0 w-full h-full object-cover opacity-65 mix-blend-overlay group-hover:scale-105 transition-transform duration-500"
              />
              <div className="relative z-10 text-center space-y-2 bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-white shadow-xl">
                <span className="material-symbols-outlined text-3xl">brush</span>
                <p className="text-xs font-bold uppercase tracking-wider">Click to Edit in 3-Column Studio</p>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-black/10 dark:border-white/10 text-center">
              <div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 font-semibold uppercase">Views</div>
                <div className="text-sm md:text-base font-bold text-zinc-900 dark:text-white">{flagship.viewsCount.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 font-semibold uppercase">Sales</div>
                <div className="text-sm md:text-base font-bold text-zinc-900 dark:text-white">{flagship.totalSales}</div>
              </div>
              <div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 font-semibold uppercase">Creator Share (80%)</div>
                <div className="text-sm md:text-base font-bold text-[#7C5CFF] dark:text-[#A78BFA]">₹{flagship.creatorEarnings.toLocaleString('en-IN')}</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= RECENT WISH DESIGNS ================= */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
            RECENT DESIGNS
          </span>
          <button
            onClick={() => onNavigateTab('designs')}
            className="text-xs text-[#7C5CFF] font-semibold hover:underline"
          >
            View all ({projects.length})
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {projects.slice(1, 5).map((project) => (
            <div
              key={project.id}
              onClick={() => onOpenStudio?.(project)}
              className="p-3.5 rounded-2xl bg-white dark:bg-[#10101A] border border-black/[0.08] dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 transition-all flex items-center justify-between group shadow-sm hover:shadow-md cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 overflow-hidden shrink-0 border border-black/5 dark:border-white/10">
                  <img src={project.thumbnailUrl} alt={project.title} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs md:text-sm font-bold text-zinc-900 dark:text-white truncate group-hover:text-[#7C5CFF] transition-colors">
                    {project.title}
                  </h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-zinc-600 dark:text-zinc-400 capitalize font-semibold">
                      {project.occasion.replace('_', ' ')}
                    </span>
                    <span className="text-zinc-400 dark:text-zinc-500">•</span>
                    <span className="text-[11px] text-[#7C5CFF] dark:text-[#A78BFA] font-bold">
                      ₹{project.priceInINR}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-3 py-1.5 rounded-full bg-zinc-50 dark:bg-zinc-800/80 group-hover:bg-[#7C5CFF]/10 text-xs font-bold text-zinc-600 dark:text-zinc-300 group-hover:text-[#7C5CFF] flex items-center gap-1 transition-colors border border-black/5 dark:border-white/5">
                <span>Edit</span>
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
