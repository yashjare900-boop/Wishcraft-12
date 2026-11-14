import React, { useState } from 'react';
import { STARTER_TEMPLATES, BLANK_STARTER } from '../data/starterTemplates';
import { OccasionType } from '../types/schema';

interface NewDesignModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProject: (title: string, starterType: string) => Promise<void>;
}

export const NewDesignModal: React.FC<NewDesignModalProps> = ({
  isOpen,
  onClose,
  onCreateProject
}) => {
  const [experienceName, setExperienceName] = useState("Rhea's 25th Starlight Reverie");
  const [selectedStarter, setSelectedStarter] = useState<OccasionType>('proposal');
  const [activeCategory, setActiveCategory] = useState<'occasion' | 'format'>('occasion');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!experienceName.trim()) return;
    setIsSubmitting(true);
    try {
      await onCreateProject(experienceName.trim(), selectedStarter);
      onClose();
    } catch (err) {
      console.error('Error creating project:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const occasionStarters = STARTER_TEMPLATES.filter(s => s.category === 'occasion');
  const formatStarters = STARTER_TEMPLATES.filter(s => s.category === 'format');

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 select-none">
      {/* Soft dark luxurious backdrop overlay matching Stitch export */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300" 
        onClick={onClose}
      />

      {/* Frosted Bottom Sheet (Mobile) & Dialog (Desktop) */}
      <div className="relative w-full max-w-lg bg-white/95 dark:bg-[#0B0B12]/95 backdrop-blur-2xl rounded-t-[32px] md:rounded-[32px] border-t md:border border-black/10 dark:border-white/10 shadow-2xl flex flex-col max-h-[92vh] z-10 animate-in slide-in-from-bottom duration-300 overflow-hidden">
        
        {/* Mobile Drag Handle */}
        <div className="pt-3 pb-1 flex justify-center w-full cursor-grab md:hidden">
          <span className="w-10 h-1.5 rounded-full bg-black/20 dark:bg-white/20"></span>
        </div>

        {/* Sheet Header & Close Button */}
        <div className="px-6 pt-3 pb-3 flex items-start justify-between border-b border-black/5 dark:border-white/10">
          <div>
            <div className="text-[10px] font-bold tracking-[0.18em] text-[#7C5CFF] uppercase mb-0.5">
              NEW WISH EXPERIENCE
            </div>
            <h2 className="text-[22px] font-bold tracking-tight text-zinc-900 dark:text-white leading-snug">
              What are we celebrating?
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
              Set an experience name and choose your occasion or interactive format foundation.
            </p>
          </div>

          <button 
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors flex items-center justify-center text-zinc-600 dark:text-zinc-300"
            aria-label="Close"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="px-6 py-5 overflow-y-auto space-y-5 flex-1 max-h-[calc(92vh-140px)] pb-8">
          {/* Experience Name Field */}
          <div>
            <label className="block text-[11px] font-bold tracking-wider text-zinc-700 dark:text-zinc-300 uppercase mb-1.5 pl-0.5" htmlFor="exp-name">
              EXPERIENCE NAME
            </label>
            <div className="relative">
              <input
                id="exp-name"
                type="text"
                value={experienceName}
                onChange={(e) => setExperienceName(e.target.value)}
                placeholder="e.g. Rhea's 25th Starlight Reverie"
                required
                className="w-full bg-zinc-50 dark:bg-zinc-900 border border-black/10 dark:border-white/10 focus:border-[#7C5CFF] focus:ring-4 focus:ring-[#7C5CFF]/15 text-zinc-900 dark:text-white text-[13px] rounded-2xl px-4 py-3.5 shadow-sm placeholder:text-zinc-400 font-semibold transition-all outline-none"
              />
            </div>
          </div>

          {/* Category Tabs: Occasions vs Special Formats */}
          <div>
            <div className="flex items-center justify-between mb-2 pl-0.5">
              <span className="text-[11px] font-bold tracking-wider text-zinc-700 dark:text-zinc-300 uppercase">
                FOUNDATION STARTERS
              </span>
              <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-0.5 rounded-lg border border-black/5 dark:border-white/10 text-[11px]">
                <button
                  type="button"
                  onClick={() => setActiveCategory('occasion')}
                  className={`px-2.5 py-1 rounded-md transition-colors ${activeCategory === 'occasion' ? 'bg-white dark:bg-zinc-900 text-[#7C5CFF] shadow-sm font-bold' : 'text-zinc-600 dark:text-zinc-400 font-semibold'}`}
                >
                  Occasions ({occasionStarters.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCategory('format')}
                  className={`px-2.5 py-1 rounded-md transition-colors ${activeCategory === 'format' ? 'bg-white dark:bg-zinc-900 text-[#7C5CFF] shadow-sm font-bold' : 'text-zinc-600 dark:text-zinc-400 font-semibold'}`}
                >
                  Special Formats ({formatStarters.length})
                </button>
              </div>
            </div>

            {/* Grid of Starters */}
            <div className="grid grid-cols-2 gap-2.5">
              {(activeCategory === 'occasion' ? occasionStarters : formatStarters).map((starter) => {
                const isSelected = selectedStarter === starter.type;
                return (
                  <button
                    key={starter.type}
                    type="button"
                    onClick={() => setSelectedStarter(starter.type)}
                    className={`relative text-left p-3.5 rounded-2xl border transition-all flex flex-col justify-between h-[108px] ${
                      isSelected
                        ? 'ring-2 ring-[#7C5CFF] shadow-[0_0_20px_rgba(124,92,255,0.25)] bg-[#7C5CFF]/15 dark:bg-[#7C5CFF]/25 border-[#7C5CFF]/40'
                        : `bg-zinc-50 dark:bg-zinc-900/90 border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 hover:shadow-sm`
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-7 h-7 rounded-xl bg-white dark:bg-zinc-800 flex items-center justify-center text-zinc-900 dark:text-white shadow-sm border border-black/5 dark:border-white/5">
                        <span className="material-symbols-outlined text-[18px] text-[#7C5CFF]">{starter.icon}</span>
                      </div>
                      {isSelected && (
                        <span className="w-4 h-4 rounded-full bg-[#7C5CFF] text-white flex items-center justify-center shadow-sm">
                          <span className="material-symbols-outlined text-[12px]">check</span>
                        </span>
                      )}
                    </div>
                    <div>
                      <div className="text-[13px] font-bold text-zinc-900 dark:text-white leading-tight">
                        {starter.title}
                      </div>
                      <div className="text-[10.5px] text-zinc-600 dark:text-zinc-400 mt-0.5 leading-snug truncate font-medium">
                        {starter.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Blank Canvas Alternative Option */}
          <div className="pt-1 text-center">
            <button
              type="button"
              onClick={() => setSelectedStarter('blank')}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold py-1 px-3 rounded-full transition-colors ${
                selectedStarter === 'blank'
                  ? 'bg-[#7C5CFF] text-white shadow-md'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-[#7C5CFF]'
              }`}
            >
              <span className="material-symbols-outlined text-[15px]">crop_square</span>
              <span>Or start with a pure blank canvas</span>
              <span>→</span>
            </button>
          </div>

          {/* Sticky Bottom Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-[#7C5CFF] via-[#8B6BFF] to-[#FF8FB8] text-white text-[14px] font-bold py-3.5 rounded-full shadow-[0_8px_24px_rgba(124,92,255,0.35)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 tracking-wide disabled:opacity-50"
            >
              <span>{isSubmitting ? 'Creating Experience...' : 'Create experience'}</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
