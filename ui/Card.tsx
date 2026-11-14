import React from 'react';
import { cn } from '../src/lib/utils';
import { StatusChip, StatusVariant } from './Chip';
import { Button } from './Button';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'obsidian' | 'subtle';
  hoverable?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(({
  className,
  variant = 'default',
  hoverable = false,
  children,
  ...props
}, ref) => {
  const variantStyles = {
    default: "bg-surface-container-lowest text-on-surface border border-black/[0.06] shadow-level-1 dark:border-white/10 dark:bg-surface-container-low",
    obsidian: "bg-[#0B0B12] text-white border border-white/12 shadow-obsidian-glow relative overflow-hidden",
    subtle: "bg-surface-container-low text-on-surface border border-outline-variant/20 shadow-none",
  };

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-[24px] p-6 transition-all duration-200",
        variantStyles[variant],
        hoverable && "hover:-translate-y-1 hover:shadow-level-3 cursor-pointer",
        className
      )}
      {...props}
    >
      {variant === 'obsidian' && (
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-secondary/15 rounded-full blur-3xl pointer-events-none" />
      )}
      {children}
    </div>
  );
});

Card.displayName = 'Card';

// ----------------- Metric Card -----------------
export interface MetricCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  delta?: string;
  deltaPositive?: boolean;
  footnote?: string;
  className?: string;
  variant?: 'default' | 'obsidian';
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  subValue,
  delta,
  deltaPositive = true,
  footnote,
  className,
  variant = 'default',
}) => {
  return (
    <Card variant={variant} className={cn("flex flex-col justify-between", className)}>
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className={cn(
          "font-label-uppercase text-xs font-semibold tracking-wider",
          variant === 'obsidian' ? "text-white/60" : "text-on-surface-variant"
        )}>
          {label}
        </span>
        {delta && (
          <span className={cn(
            "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium font-inter",
            deltaPositive 
              ? "bg-emerald-500/15 text-emerald-400" 
              : "bg-rose-500/15 text-rose-400"
          )}>
            <span>{deltaPositive ? '↑' : '↓'}</span>
            <span>{delta}</span>
          </span>
        )}
      </div>

      <div className="my-2">
        <div className="flex items-baseline gap-1">
          <span className={cn(
            "font-display-numeral text-4xl lg:text-5xl font-semibold tracking-tight",
            variant === 'obsidian'
              ? "bg-gradient-to-r from-white via-[#ADC6FF] to-[#CABEFF] bg-clip-text text-transparent"
              : "text-on-surface"
          )}>
            {value}
          </span>
          {subValue && (
            <span className={cn(
              "text-lg font-normal opacity-70",
              variant === 'obsidian' ? "text-white/70" : "text-on-surface-variant"
            )}>
              {subValue}
            </span>
          )}
        </div>
      </div>

      {footnote && (
        <p className={cn(
          "font-body-sm text-xs mt-3 flex items-center gap-1.5 pt-3 border-t",
          variant === 'obsidian' ? "text-white/40 border-white/10" : "text-outline border-black/5"
        )}>
          {footnote}
        </p>
      )}
    </Card>
  );
};

// ----------------- Project Card -----------------
export interface ProjectCardProps {
  id: string;
  title: string;
  status: StatusVariant;
  thumbnailUrl?: string;
  views?: number;
  sales?: number;
  updatedAt?: string;
  onEdit?: (id: string) => void;
  onPreview?: (id: string) => void;
  onMore?: (id: string) => void;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  id,
  title,
  status,
  thumbnailUrl,
  views = 0,
  sales = 0,
  updatedAt = 'Just now',
  onEdit,
  onPreview,
  onMore,
  className,
}) => {
  return (
    <Card hoverable className={cn("p-4 group flex flex-col justify-between overflow-hidden", className)}>
      {/* Thumbnail Aspect Ratio Frame */}
      <div className="relative w-full aspect-[16/10] rounded-[18px] bg-surface-container-high overflow-hidden mb-3.5 flex items-center justify-center">
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-on-surface-variant/40">
            <span className="text-3xl">✨</span>
            <span className="text-xs font-mono mt-1">WishCraft Canvas</span>
          </div>
        )}
        <div className="absolute top-2.5 left-2.5 z-10">
          <StatusChip status={status} />
        </div>
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          {onPreview && (
            <Button size="sm" variant="obsidian" onClick={(e) => { e.stopPropagation(); onPreview(id); }}>
              Preview
            </Button>
          )}
          {onEdit && (
            <Button size="sm" variant="primary" onClick={(e) => { e.stopPropagation(); onEdit(id); }}>
              Edit
            </Button>
          )}
        </div>
      </div>

      {/* Title & Metadata */}
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-headline-sm text-base font-semibold text-on-surface line-clamp-1 group-hover:text-primary transition-colors">
            {title}
          </h4>
          {onMore && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onMore(id); }}
              className="text-on-surface-variant hover:text-on-surface p-1 rounded-full hover:bg-surface-container transition-colors"
              title="More actions"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="6" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="12" cy="18" r="2" />
              </svg>
            </button>
          )}
        </div>
        <div className="flex items-center justify-between text-xs text-on-surface-variant pt-2 border-t border-black/5 dark:border-white/5">
          <span>{updatedAt}</span>
          <div className="flex items-center gap-3">
            <span>👁 {views}</span>
            <span>✦ {sales} sold</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

// ----------------- Marketplace Template Card -----------------
export interface MarketplaceCardProps {
  id: string;
  title: string;
  description: string;
  priceInINR: number;
  thumbnailUrl?: string;
  creatorName?: string;
  creatorAvatar?: string;
  rating?: number;
  salesCount?: number;
  onClone?: (id: string) => void;
  onPreview?: (id: string) => void;
  className?: string;
}

export const MarketplaceCard: React.FC<MarketplaceCardProps> = ({
  id,
  title,
  description,
  priceInINR,
  thumbnailUrl,
  creatorName = 'WishCraft Curated',
  creatorAvatar = 'W',
  rating = 4.9,
  salesCount = 120,
  onClone,
  onPreview,
  className,
}) => {
  return (
    <Card hoverable className={cn("p-4 group flex flex-col justify-between overflow-hidden", className)}>
      <div className="relative w-full aspect-[4/3] rounded-[18px] bg-surface-container-high overflow-hidden mb-3.5 flex items-center justify-center">
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#1B1128] to-[#0A0711] flex items-center justify-center text-secondary-fixed">
            <span className="text-4xl">💎</span>
          </div>
        )}
        <div className="absolute top-2.5 right-2.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white font-label-md text-xs font-semibold">
          ₹{priceInINR}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-on-surface-variant">
          <div className="w-5 h-5 rounded-full bg-secondary text-white font-semibold flex items-center justify-center text-[10px]">
            {creatorAvatar}
          </div>
          <span className="font-medium text-on-surface">{creatorName}</span>
          <span>•</span>
          <span className="text-amber-500">★ {rating}</span>
          <span>({salesCount})</span>
        </div>

        <h4 className="font-headline-sm text-base font-semibold text-on-surface line-clamp-1">
          {title}
        </h4>
        <p className="text-xs text-on-surface-variant line-clamp-2">
          {description}
        </p>

        <div className="pt-3 flex items-center gap-2">
          {onPreview && (
            <Button size="sm" variant="secondary" className="flex-1" onClick={() => onPreview(id)}>
              Preview
            </Button>
          )}
          {onClone && (
            <Button size="sm" variant="primary" className="flex-1" onClick={() => onClone(id)}>
              Clone ₹{priceInINR}
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};

export default Card;
