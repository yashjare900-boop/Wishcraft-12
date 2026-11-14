import { useState, useCallback, useRef } from 'react';
import { CreatorProject, StoryPage } from '../types/schema';

export interface EditorHistoryState {
  project: CreatorProject;
  canUndo: boolean;
  canRedo: boolean;
  undo: () => void;
  redo: () => void;
  setProject: (newProject: CreatorProject | ((prev: CreatorProject) => CreatorProject)) => void;
  updatePages: (pages: StoryPage[]) => void;
}

export function useEditorHistory(initialProject: CreatorProject): EditorHistoryState {
  const [project, setProjectState] = useState<CreatorProject>(initialProject);
  const pastRef = useRef<CreatorProject[]>([]);
  const futureRef = useRef<CreatorProject[]>([]);

  const setProject = useCallback((updater: CreatorProject | ((prev: CreatorProject) => CreatorProject)) => {
    setProjectState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      if (JSON.stringify(prev) === JSON.stringify(next)) {
        return prev;
      }
      pastRef.current.push(prev);
      if (pastRef.current.length > 50) {
        pastRef.current.shift(); // Cap history stack at 50
      }
      futureRef.current = []; // Clear future on new action
      return next;
    });
  }, []);

  const updatePages = useCallback((pages: StoryPage[]) => {
    setProject((prev) => ({
      ...prev,
      updatedAt: new Date().toISOString(),
      designData: {
        ...prev.designData,
        pages,
      },
    }));
  }, [setProject]);

  const undo = useCallback(() => {
    if (pastRef.current.length === 0) return;
    const previous = pastRef.current.pop()!;
    setProjectState((current) => {
      futureRef.current.unshift(current);
      return previous;
    });
  }, []);

  const redo = useCallback(() => {
    if (futureRef.current.length === 0) return;
    const next = futureRef.current.shift()!;
    setProjectState((current) => {
      pastRef.current.push(current);
      return next;
    });
  }, []);

  return {
    project,
    canUndo: pastRef.current.length > 0,
    canRedo: futureRef.current.length > 0,
    undo,
    redo,
    setProject,
    updatePages,
  };
}
