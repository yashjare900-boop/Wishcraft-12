import React from 'react';
import { cn } from '../src/lib/utils';

export type StatusVariant = 'published' | 'under_review' | 'draft' | 'completed' | 'pending' | 'pro' | 'default';

export interface StatusChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: StatusVariant;
  label?: string;
  showDot?: boolean;
}

export const StatusChip: React.FC<StatusChipProps> = ({
  status = 'default',
  label,
  showDot = true,
  className,
  children,
  ...props
}) => {
  const statusStyles: Record<StatusVariant, { pill: string; dot: string; defaultLabel: string }> = {
    published: {
      pill: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20',
      dot: 'bg-emerald-500',
      defaultLabel: 'Published',
    },
    under_review: {
      pill: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20',
      dot: 'bg-amber-500 animate-pulse',
      defaultLabel: 'In Review',
    },
    draft: {
      pill: 'bg-neutral-500/10 text-neutral-600 dark:text-neutral-400 border border-neutral-500/20',
      dot: 'bg-neutral-400',
      defaultLabel: 'Draft',
    },
    completed: {
      pill: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20',
      dot: 'bg-emerald-500',
      defaultLabel: 'Completed',
    },
    pending: {
      pill: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20',
      dot: 'bg-amber-500 animate-pulse',
      defaultLabel: 'Pending',
    },
    pro: {
      pill: 'bg-gradient-to-r from-secondary/15 to-tertiary/15 text-secondary dark:text-secondary-fixed border border-secondary/30',
      dot: 'bg-secondary',
      defaultLabel: 'Pro',
    },
    default: {
      pill: 'bg-surface-container text-on-surface-variant border border-outline-variant/30',
      dot: 'bg-outline',
      defaultLabel: 'Status',
    },
  };

  const config = statusStyles[status];
  const displayLabel = label || children || config.defaultLabel;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-label-uppercase text-[11px] font-semibold tracking-wider uppercase select-none transition-colors",
        config.pill,
        className
      )}
      {...props}
    >
      {showDot && (
        <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", config.dot)} />
      )}
      {displayLabel}
    </span>
  );
};

export interface FilterChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  count?: number;
}

export const FilterChip: React.FC<FilterChipProps> = ({
  active = false,
  count,
  children,
  className,
  ...props
}) => {
  return (
    <button
      type="button"
      className={cn(
        "h-8 px-3.5 rounded-full text-xs font-medium font-inter tracking-tight transition-all duration-150 inline-flex items-center gap-1.5 select-none shrink-0",
        active
          ? "bg-on-surface text-surface-container-lowest shadow-sm"
          : "bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface border border-black/5 dark:border-white/5",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {typeof count === 'number' && (
        <span className={cn(
          "text-[10px] px-1.5 py-0.2 rounded-full",
          active ? "bg-white/20 text-white" : "bg-black/5 dark:bg-white/10 text-on-surface-variant"
        )}>
          {count}
        </span>
      )}
    </button>
  );
};

export default StatusChip;
