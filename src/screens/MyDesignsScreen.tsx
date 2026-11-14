import React, { useState } from 'react';
import { useProjects } from '../hooks/useProjects';
import { CreatorProject, ProjectStatus } from '../types/schema';

interface MyDesignsScreenProps {
  onNewDesign: () => void;
  onOpenStudio?: (project: CreatorProject) => void;
}

export const MyDesignsScreen: React.FC<MyDesignsScreenProps> = ({
  onNewDesign,
  onOpenStudio
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'live' | 'drafts' | 'review'>('all');
  const [search, setSearch] = useState('');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [projectToDelete, setProjectToDelete] = useState<CreatorProject | null>(null);

  const {
    projects,
    filteredProjects,
    counts,
    loading,
    error,
    refresh,
    duplicateProject,
    updateStatus,
    deleteProject
  } = useProjects(activeTab);

  // Search filtering
  const displayProjects = filteredProjects.filter(p => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return p.title.toLowerCase().includes(q) || p.occasion.toLowerCase().includes(q);
  });

  // Render Status Chip with exact Stitch dots & colors
  const renderStatusChip = (status: ProjectStatus) => {
    switch (status) {
      case 'published':
        return (
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[10px] uppercase tracking-wider">Live</span>
          </div>
        );
      case 'under_review':
        return (
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/30 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            <span className="text-[10px] uppercase tracking-wider">In review</span>
          </div>
        );
      case 'rejected':
        return (
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
            <span className="text-[10px] uppercase tracking-wider">Rejected</span>
          </div>
        );
      case 'draft':
      default:
        return (
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            <span className="text-[10px] uppercase tracking-wider">Draft</span>
          </div>
        );
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 pb-16">
      {/* ================= EDITORIAL HEADER (DESKTOP & MOBILE) ================= */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-black/5 dark:border-white/10">
        <div className="flex flex-col max-w-xl">
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#7C5CFF]"></span>
            <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-widest">
              Creator Studio / Archive
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
            My designs
          </h1>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
            Bespoke digital experiences & micro-portals crafted for high-touch personal milestones.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 text-xs shadow-sm border border-black/5 dark:border-white/10 font-semibold">
            <span className="material-symbols-outlined text-[16px] text-[#7C5CFF]">cloud_done</span>
            <span>Auto-synced</span>
          </div>

          <button
            onClick={onNewDesign}
            className="h-10 px-5 rounded-full bg-gradient-to-r from-[#7C5CFF] via-[#8B6BFF] to-[#FF8FB8] text-white font-bold text-xs flex items-center gap-2 shadow-[0_4px_18px_rgba(124,92,255,0.35)] hover:shadow-[0_6px_22px_rgba(124,92,255,0.5)] hover:scale-[1.03] active:scale-[0.98] transition-all"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>New design</span>
          </button>
        </div>
      </section>

      {/* ================= FILTER TABS & SEARCH BAR ================= */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-2 rounded-2xl bg-white dark:bg-[#10101A] border border-black/[0.08] dark:border-white/10 shadow-sm">
        {/* Segmented Filter Pills matching Stitch export */}
        <div className="flex items-center gap-1 p-1 bg-zinc-100 dark:bg-zinc-800/80 rounded-xl overflow-x-auto">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              activeTab === 'all'
                ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm font-bold'
                : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            All <span className="opacity-75 font-mono ml-0.5">{counts.all}</span>
          </button>
          <button
            onClick={() => setActiveTab('live')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              activeTab === 'live'
                ? 'bg-white dark:bg-zinc-900 text-emerald-600 dark:text-emerald-400 shadow-sm font-bold'
                : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            Live <span className="opacity-75 font-mono ml-0.5">{counts.live}</span>
          </button>
          <button
            onClick={() => setActiveTab('drafts')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              activeTab === 'drafts'
                ? 'bg-white dark:bg-zinc-900 text-amber-600 dark:text-amber-400 shadow-sm font-bold'
                : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            Drafts <span className="opacity-75 font-mono ml-0.5">{counts.drafts}</span>
          </button>
          <button
            onClick={() => setActiveTab('review')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              activeTab === 'review'
                ? 'bg-white dark:bg-zinc-900 text-[#7C5CFF] dark:text-[#A78BFA] shadow-sm font-bold'
                : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
            }`}
          >
            In review <span className="opacity-75 font-mono ml-0.5">{counts.review}</span>
          </button>
        </div>

        {/* Search input */}
        <div className="relative flex-1 sm:max-w-xs">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-[16px]">
            search
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search designs or occasions..."
            className="w-full h-9 pl-9 pr-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:bg-white dark:focus:bg-zinc-900 transition-all border border-black/5 dark:border-white/10 focus:border-[#7C5CFF]"
          />
        </div>
      </div>

      {/* ================= LOADING STATE ================= */}
      {loading && (
        <div className="py-20 flex flex-col items-center justify-center space-y-3">
          <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
          <span className="text-xs text-on-surface-variant font-medium">Loading project catalog...</span>
        </div>
      )}

      {/* ================= ERROR STATE ================= */}
      {error && !loading && (
        <div className="p-6 rounded-2xl bg-error-container/20 border border-error/30 text-center space-y-3">
          <span className="material-symbols-outlined text-3xl text-error">error</span>
          <p className="text-xs text-error font-medium">{error}</p>
          <button onClick={refresh} className="px-4 py-1.5 rounded-full bg-error text-white text-xs font-semibold">
            Try again
          </button>
        </div>
      )}

      {/* ================= EMPTY STATE ================= */}
      {!loading && !error && displayProjects.length === 0 && (
        <div className="p-12 text-center rounded-3xl bg-surface-container-low/40 border border-dashed border-outline-variant/40 space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-3xl">
            <span className="material-symbols-outlined text-3xl">auto_awesome</span>
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-semibold text-on-surface">No designs found</h3>
            <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
              {search ? `No designs matching "${search}".` : `No projects found in this filter tab. Ready to craft your next digital keepsake?`}
            </p>
          </div>
          <button
            onClick={onNewDesign}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#FF8FB8] text-white text-xs font-semibold shadow-md hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>Create new wish</span>
          </button>
        </div>
      )}

      {/* ================= 2-COL (MOBILE) / 3-4 COL (DESKTOP) GRID ================= */}
      {!loading && !error && displayProjects.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
          {displayProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col group relative bg-white dark:bg-[#10101A] rounded-3xl p-3 shadow-[0_4px_24px_-4px_rgba(13,14,21,0.06)] hover:shadow-[0_12px_32px_-6px_rgba(13,14,21,0.12)] border border-black/[0.08] dark:border-white/10 transition-all hover:-translate-y-1"
            >
              {/* Ethereal Gradient Tile with Realistic Mini Phone */}
              <div 
                className="relative w-full aspect-[4/5] rounded-2xl p-2.5 flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-100/60 via-purple-100/40 to-pink-100/50 dark:from-indigo-950/40 dark:via-purple-950/30 dark:to-slate-900/40 cursor-pointer"
                onClick={() => onOpenStudio?.(project)}
              >
                {/* Phone Frame Wrapper */}
                <div className="relative w-[88%] h-[94%] bg-inverse-surface rounded-[18px] p-[3px] shadow-[0_12px_28px_rgba(15,23,42,0.18)] transition-transform duration-300 group-hover:scale-[1.03]">
                  {/* Notch / Dynamic Island */}
                  <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-8 h-1.5 bg-inverse-surface rounded-full z-20 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-black/80"></div>
                  </div>

                  {/* Screen Content Preview */}
                  <div className="w-full h-full rounded-[15px] overflow-hidden relative bg-[#090b14]">
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end">
                      <span className="text-[9px] text-white/90 font-medium truncate">
                        {project.title}
                      </span>
                      <span className="text-[7.5px] text-white/60 uppercase tracking-wider truncate">
                        {project.occasion} • ₹{project.priceInINR}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick 3-Dots Floating Action Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMenuId(activeMenuId === project.id ? null : project.id);
                  }}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 dark:bg-black/80 hover:bg-black/80 backdrop-blur-md flex items-center justify-center text-white shadow-sm active:scale-90 transition-transform z-30"
                  aria-label="Options"
                >
                  <span className="material-symbols-outlined text-[16px]">more_horiz</span>
                </button>

                {/* Dropdown Menu */}
                {activeMenuId === project.id && (
                  <div
                    className="absolute right-2 top-10 w-48 rounded-2xl bg-white dark:bg-[#12121E] border border-black/10 dark:border-white/15 shadow-2xl py-1.5 z-40 text-xs font-semibold"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => {
                        setActiveMenuId(null);
                        onOpenStudio?.(project);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-2 text-zinc-900 dark:text-white"
                    >
                      <span className="material-symbols-outlined text-[16px] text-[#7C5CFF]">edit</span>
                      <span>Edit in Studio</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveMenuId(null);
                        alert(`Opening live preview for "${project.title}"`);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-2 text-zinc-900 dark:text-white"
                    >
                      <span className="material-symbols-outlined text-[16px] text-secondary">visibility</span>
                      <span>Live Preview</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveMenuId(null);
                        duplicateProject(project.id);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-2 text-zinc-900 dark:text-white"
                    >
                      <span className="material-symbols-outlined text-[16px]">content_copy</span>
                      <span>Duplicate</span>
                    </button>

                    {project.status === 'draft' ? (
                      <button
                        onClick={() => {
                          setActiveMenuId(null);
                          updateStatus(project.id, 'under_review');
                        }}
                        className="w-full px-3 py-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-2 text-[#7C5CFF]"
                      >
                        <span className="material-symbols-outlined text-[16px]">publish</span>
                        <span>Submit for Review</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setActiveMenuId(null);
                          updateStatus(project.id, 'draft');
                        }}
                        className="w-full px-3 py-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center gap-2 text-zinc-600 dark:text-zinc-400"
                      >
                        <span className="material-symbols-outlined text-[16px]">lock_reset</span>
                        <span>Move to Draft</span>
                      </button>
                    )}

                    <div className="h-px bg-black/10 dark:bg-white/10 my-1"></div>

                    <button
                      onClick={() => {
                        setActiveMenuId(null);
                        setProjectToDelete(project);
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-rose-500/10 flex items-center gap-2 text-rose-600 dark:text-rose-400"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                      <span>Delete</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Card Metadata */}
              <div className="pt-2.5 pb-1 px-1 flex flex-col space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] md:text-[14px] leading-tight text-zinc-900 dark:text-white font-bold truncate">
                    {project.title}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-0.5">
                  {renderStatusChip(project.status)}
                  <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-semibold truncate">
                    {new Date(project.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {projectToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setProjectToDelete(null)} />
          <div className="relative w-full max-w-sm rounded-3xl bg-surface-container-lowest p-6 shadow-2xl border border-outline-variant/30 space-y-4 z-10 text-center">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-error/10 text-error flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">delete_forever</span>
            </div>
            <h3 className="text-base font-semibold text-on-surface">Delete Wish Design?</h3>
            <p className="text-xs text-on-surface-variant">
              Are you sure you want to permanently delete "{projectToDelete.title}"? This cannot be undone.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setProjectToDelete(null)}
                className="flex-1 py-2.5 rounded-full bg-surface-container-high text-xs font-semibold text-on-surface"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteProject(projectToDelete.id);
                  setProjectToDelete(null);
                }}
                className="flex-1 py-2.5 rounded-full bg-error text-xs font-semibold text-white shadow-md shadow-error/20"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
