import { useState, useEffect, useCallback } from 'react';
import { CreatorProject, ProjectStatus } from '../types/schema';
import { DataService } from '../services/dataService';

export const useProjects = (filterTab: 'all' | 'live' | 'drafts' | 'review' = 'all') => {
  const [projects, setProjects] = useState<CreatorProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const list = await DataService.getProjects();
      setProjects(list);
    } catch (err: any) {
      setError(err?.message || 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const filteredProjects = projects.filter((p) => {
    if (filterTab === 'live') return p.status === 'published';
    if (filterTab === 'drafts') return p.status === 'draft';
    if (filterTab === 'review') return p.status === 'under_review';
    return true;
  });

  const counts = {
    all: projects.length,
    live: projects.filter(p => p.status === 'published').length,
    drafts: projects.filter(p => p.status === 'draft').length,
    review: projects.filter(p => p.status === 'under_review').length,
    rejected: projects.filter(p => p.status === 'rejected').length
  };

  const createProject = async (title: string, starterType: string) => {
    const created = await DataService.createProjectFromStarter({ title, starterType });
    await fetchProjects();
    return created;
  };

  const duplicateProject = async (id: string) => {
    const copy = await DataService.duplicateProject(id);
    await fetchProjects();
    return copy;
  };

  const updateStatus = async (id: string, status: ProjectStatus) => {
    const success = await DataService.updateStatus(id, status);
    await fetchProjects();
    return success;
  };

  const deleteProject = async (id: string) => {
    const success = await DataService.deleteProject(id);
    await fetchProjects();
    return success;
  };

  return {
    projects,
    filteredProjects,
    counts,
    loading,
    error,
    refresh: fetchProjects,
    createProject,
    duplicateProject,
    updateStatus,
    deleteProject
  };
};
