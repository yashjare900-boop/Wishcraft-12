import React, { useState } from 'react';
import { CreatorProject, ProjectStatus } from '../types/project';
import { StatusChip, FilterChip } from '../../ui/Chip';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { EmptyState } from '../../ui/EmptyState';
import { Modal } from '../../ui/Modal';

interface MyDesignsHubProps {
  projects: CreatorProject[];
  onOpenNewDesign: () => void;
  onOpenStudio: (project: CreatorProject) => void;
  onDuplicateProject: (id: string) => void;
  onDeleteProject: (id: string) => void;
  onUpdateStatus: (id: string, status: ProjectStatus) => void;
}

export const MyDesignsHub: React.FC<MyDesignsHubProps> = ({
  projects,
  onOpenNewDesign,
  onOpenStudio,
  onDuplicateProject,
  onDeleteProject,
  onUpdateStatus
}) => {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<ProjectStatus | 'all'>('all');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [projectToDelete, setProjectToDelete] = useState<CreatorProject | null>(null);

  const filteredProjects = projects.filter((p) => {
    if (activeFilter !== 'all' && p.status !== activeFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return p.title.toLowerCase().includes(q) || p.occasion.toLowerCase().includes(q);
    }
    return true;
  });

  const counts = {
    all: projects.length,
    draft: projects.filter((p) => p.status === 'draft').length,
    published: projects.filter((p) => p.status === 'published').length,
    under_review: projects.filter((p) => p.status === 'under_review').length
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header & Primary CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold text-on-surface tracking-tight font-display-hero">
            My Wish Designs
          </h2>
          <p className="text-xs text-on-surface-variant mt-1">
            Manage your bespoke keepsakes, review statuses, and live marketplace offerings.
          </p>
        </div>

        <Button variant="primary" onClick={onOpenNewDesign} className="shadow-lg shadow-primary/20 shrink-0">
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>Create New Wish</span>
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-3 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 shadow-sm">
        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <FilterChip
            label="All Crafts"
            count={counts.all}
            active={activeFilter === 'all'}
            onClick={() => setActiveFilter('all')}
          />
          <FilterChip
            label="Live"
            count={counts.published}
            active={activeFilter === 'published'}
            onClick={() => setActiveFilter('published')}
          />
          <FilterChip
            label="In Review"
            count={counts.under_review}
            active={activeFilter === 'under_review'}
            onClick={() => setActiveFilter('under_review')}
          />
          <FilterChip
            label="Drafts"
            count={counts.draft}
            active={activeFilter === 'draft'}
            onClick={() => setActiveFilter('draft')}
          />
        </div>

        {/* Search Field */}
        <div className="w-full md:w-72">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects or occasions..."
            leadingIcon="search"
          />
        </div>
      </div>

      {/* Projects Grid or Empty State */}
      {filteredProjects.length === 0 ? (
        <EmptyState
          title="No wish designs found"
          description={
            search
              ? `No projects matching "${search}". Try adjusting your search or filters.`
              : 'You have no wish projects in this view yet. Start crafting your first keepsake!'
          }
          actionLabel="Create Wish Experience"
          onAction={onOpenNewDesign}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="relative rounded-2xl bg-surface-container-lowest border border-outline-variant/30 hover:border-outline-variant/70 shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col group"
            >
              {/* Thumbnail Stage */}
              <div
                className="relative aspect-[16/10] bg-surface-container overflow-hidden cursor-pointer"
                onClick={() => onOpenStudio(project)}
              >
                {project.thumbnailUrl ? (
                  <img
                    src={project.thumbnailUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-secondary/20 to-primary/20 text-primary font-bold">
                    WishCraft
                  </div>
                )}
                {/* Status Badge overlay */}
                <div className="absolute top-3 left-3">
                  <StatusChip status={project.status} />
                </div>

                {/* Price pill */}
                <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold border border-white/10">
                  ₹{project.priceInINR}
                </div>

                {/* Quick Edit Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-3 py-1.5 rounded-full bg-white text-on-surface text-xs font-semibold shadow-lg flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px]">brush</span>
                    Open in Studio
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-base text-on-surface line-clamp-1 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>

                    {/* 3-Dot Options Trigger */}
                    <div className="relative">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMenuId(activeMenuId === project.id ? null : project.id);
                        }}
                        className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]">more_vert</span>
                      </button>

                      {/* Dropdown Menu */}
                      {activeMenuId === project.id && (
                        <div
                          className="absolute right-0 top-9 w-48 rounded-xl bg-surface-container-lowest border border-outline-variant/40 shadow-xl py-1.5 z-30 text-xs font-medium"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            onClick={() => {
                              setActiveMenuId(null);
                              onOpenStudio(project);
                            }}
                            className="w-full px-3 py-2 text-left hover:bg-surface-container flex items-center gap-2 text-on-surface"
                          >
                            <span className="material-symbols-outlined text-[16px]">edit</span>
                            Edit in Studio
                          </button>

                          <button
                            onClick={() => {
                              setActiveMenuId(null);
                              onDuplicateProject(project.id);
                            }}
                            className="w-full px-3 py-2 text-left hover:bg-surface-container flex items-center gap-2 text-on-surface"
                          >
                            <span className="material-symbols-outlined text-[16px]">content_copy</span>
                            Duplicate Design
                          </button>

                          {project.status === 'draft' ? (
                            <button
                              onClick={() => {
                                setActiveMenuId(null);
                                onUpdateStatus(project.id, 'under_review');
                              }}
                              className="w-full px-3 py-2 text-left hover:bg-surface-container flex items-center gap-2 text-primary"
                            >
                              <span className="material-symbols-outlined text-[16px]">publish</span>
                              Submit for Review
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                setActiveMenuId(null);
                                onUpdateStatus(project.id, 'draft');
                              }}
                              className="w-full px-3 py-2 text-left hover:bg-surface-container flex items-center gap-2 text-on-surface-variant"
                            >
                              <span className="material-symbols-outlined text-[16px]">lock_reset</span>
                              Move to Draft
                            </button>
                          )}

                          <div className="h-px bg-outline-variant/20 my-1"></div>

                          <button
                            onClick={() => {
                              setActiveMenuId(null);
                              setProjectToDelete(project);
                            }}
                            className="w-full px-3 py-2 text-left hover:bg-error-container/20 flex items-center gap-2 text-error"
                          >
                            <span className="material-symbols-outlined text-[16px]">delete</span>
                            Delete Project
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-on-surface-variant capitalize mt-0.5">
                    {project.occasion} • Updated {new Date(project.updatedAt).toLocaleDateString()}
                  </p>
                </div>

                {/* Metrics Footer */}
                <div className="pt-2 border-t border-outline-variant/20 flex items-center justify-between text-xs text-on-surface-variant">
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[15px]">visibility</span>
                    <span>{project.viewsCount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[15px]">shopping_bag</span>
                    <span>{project.totalSales} sales</span>
                  </div>
                  <div className="font-semibold text-primary">
                    ₹{project.creatorEarnings.toLocaleString('en-IN')} (80%)
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {projectToDelete && (
        <Modal
          isOpen={true}
          onClose={() => setProjectToDelete(null)}
          title="Delete Wish Project?"
          description={`Are you sure you want to permanently delete "${projectToDelete.title}"? This action cannot be undone.`}
          confirmLabel="Delete Permanently"
          cancelLabel="Cancel"
          onConfirm={() => {
            onDeleteProject(projectToDelete.id);
            setProjectToDelete(null);
          }}
        />
      )}
    </div>
  );
};
