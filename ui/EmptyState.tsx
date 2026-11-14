import React from 'react';
import { cn } from '../src/lib/utils';
import { Button } from './Button';
import { Card } from './Card';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = (
    <div className="w-16 h-16 rounded-3xl bg-secondary/10 text-secondary flex items-center justify-center text-3xl border border-secondary/20 shadow-sm">
      ✦
    </div>
  ),
  title,
  description,
  actionLabel,
  onAction,
  className,
}) => {
  return (
    <Card className={cn(
      "p-12 flex flex-col items-center justify-center text-center space-y-4 border-dashed border-2 border-black/10 dark:border-white/10 bg-surface-container-low/30",
      className
    )}>
      <div className="mb-1 animate-bounce-short">
        {icon}
      </div>

      <div className="max-w-sm space-y-1.5">
        <h3 className="font-headline-md text-xl font-semibold text-on-surface tracking-tight">
          {title}
        </h3>
        <p className="font-body-sm text-sm text-on-surface-variant leading-relaxed">
          {description}
        </p>
      </div>

      {actionLabel && onAction && (
        <div className="pt-2">
          <Button variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </Card>
  );
};

export default EmptyState;
