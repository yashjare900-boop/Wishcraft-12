import { useState, useEffect, useRef } from 'react';
import { CreatorProject } from '../types/schema';
import { DataService } from '../services/dataService';

export type SaveStatus = 'saved' | 'saving' | 'unsaved';

export function useAutosave(project: CreatorProject, debounceMs: number = 800) {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved');
  const [lastSaved, setLastSaved] = useState<Date>(new Date());
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const initialMount = useRef(true);

  useEffect(() => {
    // Skip autosave on initial mount
    if (initialMount.current) {
      initialMount.current = false;
      return;
    }

    setSaveStatus('unsaved');

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(async () => {
      setSaveStatus('saving');
      try {
        await DataService.updateProject(project.id, {
          title: project.title,
          designData: project.designData,
          updatedAt: new Date().toISOString(),
        });
        localStorage.setItem(`wishcraft_creator_project_${project.id}`, JSON.stringify(project));
        setSaveStatus('saved');
        setLastSaved(new Date());
      } catch (err) {
        console.error('Autosave error:', err);
        setSaveStatus('unsaved');
      }
    }, debounceMs);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [project, debounceMs]);

  return { saveStatus, lastSaved };
}
