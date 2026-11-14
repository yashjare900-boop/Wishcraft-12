import React, { useState } from 'react';
import { Sheet } from '../../ui/Sheet';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { OccasionType } from '../types/project';

interface NewDesignSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProject: (params: {
    title: string;
    occasion: OccasionType;
    mode: 'blank' | 'curated';
    templateTheme?: string;
  }) => void;
}

interface OccasionOption {
  type: OccasionType;
  title: string;
  subtitle: string;
  icon: string;
  colorClass: string;
}

const OCCASIONS: OccasionOption[] = [
  {
    type: 'birthday',
    title: 'Birthday',
    subtitle: 'Milestones & toasts',
    icon: 'cake',
    colorClass: 'from-amber-500/10 via-rose-500/5 to-transparent text-amber-700'
  },
  {
    type: 'proposal',
    title: 'Proposal',
    subtitle: 'Interactive vows',
    icon: 'diamond',
    colorClass: 'from-[#1A7CFF]/15 via-[#7C5CFF]/10 to-white/60 text-[#1A7CFF]'
  },
  {
    type: 'anniversary',
    title: 'Anniversary',
    subtitle: 'Love & memory reels',
    icon: 'all_inclusive',
    colorClass: 'from-orange-500/10 via-amber-400/5 to-transparent text-orange-700'
  },
  {
    type: 'sorry',
    title: 'Sorry',
    subtitle: 'Heartfelt amends',
    icon: 'volunteer_activism',
    colorClass: 'from-blue-400/10 via-indigo-300/5 to-transparent text-blue-700'
  },
  {
    type: 'milestone',
    title: 'Milestone',
    subtitle: 'Career & achievements',
    icon: 'emoji_events',
    colorClass: 'from-emerald-500/10 via-teal-400/5 to-transparent text-emerald-700'
  },
  {
    type: 'valentine',
    title: 'Romantic',
    subtitle: 'Starlight keepsake',
    icon: 'favorite',
    colorClass: 'from-pink-500/10 via-rose-400/5 to-transparent text-rose-700'
  }
];

export const NewDesignSheet: React.FC<NewDesignSheetProps> = ({
  isOpen,
  onClose,
  onCreateProject
}) => {
  const [title, setTitle] = useState("Rhea's 25th Starlight Reverie");
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionType>('proposal');
  const [mode, setMode] = useState<'blank' | 'curated'>('curated');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateProject({
      title: title.trim() || 'Untitled Wish Experience',
      occasion: selectedOccasion,
      mode,
      templateTheme: selectedOccasion === 'proposal' ? 'sapphire-vault' : 'royal-velvet'
    });
    onClose();
  };

  return (
    <Sheet isOpen={isOpen} onClose={onClose} title="What are we celebrating?">
      <form onSubmit={handleSubmit} className="space-y-5">
        <p className="text-xs text-on-surface-variant -mt-2">
          Set an experience name and choose your occasion foundation.
        </p>

        {/* Experience Name */}
        <div>
          <label className="block text-[11px] font-semibold tracking-wider text-on-surface-variant uppercase mb-1.5 pl-0.5">
            EXPERIENCE NAME
          </label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Rhea's 25th Starlight Reverie"
            required
            leadingIcon="auto_fix_high"
          />
        </div>

        {/* Occasion Selection Grid */}
        <div>
          <div className="flex items-center justify-between mb-2 pl-0.5">
            <span className="text-[11px] font-semibold tracking-wider text-on-surface-variant uppercase">
              SELECT OCCASION
            </span>
            <span className="text-[11px] text-primary font-medium">Curated palettes</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {OCCASIONS.map((occ) => {
              const isSelected = selectedOccasion === occ.type;
              return (
                <button
                  key={occ.type}
                  type="button"
                  onClick={() => setSelectedOccasion(occ.type)}
                  className={`relative text-left p-3.5 rounded-2xl border transition-all flex flex-col justify-between h-[106px] ${
                    isSelected
                      ? 'ring-2 ring-primary shadow-[0_0_20px_rgba(26,124,255,0.22)] bg-gradient-to-br from-primary/15 via-secondary/10 to-surface-container border-primary/30'
                      : 'bg-gradient-to-br ' + occ.colorClass + ' border-outline-variant/30 hover:border-outline-variant/60 hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="w-7 h-7 rounded-xl bg-surface-container flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]">{occ.icon}</span>
                    </div>
                    {isSelected && (
                      <span className="w-4 h-4 rounded-full bg-primary text-white flex items-center justify-center shadow-sm">
                        <span className="material-symbols-outlined text-[12px]">check</span>
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-on-surface leading-tight">
                      {occ.title}
                    </div>
                    <div className="text-[10.5px] text-on-surface-variant mt-0.5 leading-snug">
                      {occ.subtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Canvas Foundation Mode */}
        <div>
          <span className="block text-[11px] font-semibold tracking-wider text-on-surface-variant uppercase mb-2 pl-0.5">
            CANVAS FOUNDATION
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMode('curated')}
              className={`p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all ${
                mode === 'curated'
                  ? 'border-primary bg-primary/5 ring-1 ring-primary'
                  : 'border-outline-variant/30 hover:border-outline-variant/60 bg-surface'
              }`}
            >
              <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">auto_awesome</span>
              <div>
                <div className="text-xs font-semibold text-on-surface">Curated Starter</div>
                <div className="text-[10px] text-on-surface-variant mt-0.5">Pre-arranged layouts</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMode('blank')}
              className={`p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all ${
                mode === 'blank'
                  ? 'border-primary bg-primary/5 ring-1 ring-primary'
                  : 'border-outline-variant/30 hover:border-outline-variant/60 bg-surface'
              }`}
            >
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mt-0.5">crop_square</span>
              <div>
                <div className="text-xs font-semibold text-on-surface">Blank Canvas</div>
                <div className="text-[10px] text-on-surface-variant mt-0.5">Start from zero</div>
              </div>
            </button>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <Button type="submit" variant="primary" className="w-full justify-center">
            <span>Create Wish Experience</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Button>
        </div>
      </form>
    </Sheet>
  );
};
