import React, { useEffect } from 'react';
import { cn } from '../src/lib/utils';
import { Button } from './Button';

export interface SheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  showHandle?: boolean;
}

export const Sheet: React.FC<SheetProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  className,
  showHandle = true,
}) => {
  // Prevent background scrolling when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6">
      {/* Dimmed backdrop with blur */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ease-out"
        onClick={onClose}
      />

      {/* Sheet Content Container: Bottom sheet on mobile, floating modal on desktop */}
      <div
        className={cn(
          "relative z-10 w-full max-h-[90vh] overflow-y-auto bg-surface-container-lowest text-on-surface shadow-level-4 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
          // Mobile: slide up, rounded top
          "rounded-t-[32px] p-6 pb-safe border-t border-black/5",
          // Desktop: centered floating card
          "md:rounded-[28px] md:max-w-lg md:border md:border-black/10 dark:md:border-white/10 dark:bg-surface-container-low",
          className
        )}
      >
        {/* Mobile Drag Handle */}
        {showHandle && (
          <div className="flex md:hidden justify-center pb-3 -mt-2">
            <div className="w-12 h-1.5 rounded-full bg-outline-variant/60" />
          </div>
        )}

        {/* Header */}
        {(title || description) && (
          <div className="flex items-start justify-between gap-4 mb-4 pb-3 border-b border-black/5 dark:border-white/5">
            <div>
              {title && (
                <h3 className="font-headline-md text-xl font-semibold text-on-surface">
                  {title}
                </h3>
              )}
              {description && (
                <p className="font-body-sm text-xs text-on-surface-variant mt-1">
                  {description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-on-surface-variant hover:text-on-surface p-1.5 rounded-full hover:bg-surface-container transition-colors"
              title="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Body Content */}
        <div className="space-y-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Sheet;
