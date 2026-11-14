import React from 'react';
import { cn } from '../src/lib/utils';
import { Button } from './Button';

export interface TopBarProps {
  title?: string;
  autoSaveStatus?: 'saved' | 'saving' | 'error';
  currentDevice?: 'phone' | 'tablet' | 'desktop';
  onDeviceChange?: (device: 'phone' | 'tablet' | 'desktop') => void;
  onPreview?: () => void;
  onSubmitReview?: () => void;
  onBack?: () => void;
  showBack?: boolean;
  avatarText?: string;
  userRole?: string;
  className?: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  title = 'Royal Velvet Birthday Wish',
  autoSaveStatus = 'saved',
  currentDevice = 'phone',
  onDeviceChange,
  onPreview,
  onSubmitReview,
  onBack,
  showBack = true,
  avatarText = 'Y',
  userRole = '👑 Admin',
  className,
}) => {
  return (
    <header className={cn(
      "h-16 w-full bg-surface-container-lowest/85 backdrop-blur-xl border-b border-black/[0.06] dark:border-white/10 dark:bg-surface-container-low/85 px-4 md:px-6 flex items-center justify-between select-none z-30 shrink-0",
      className
    )}>
      {/* Left: Back button & Title with Auto-save pill */}
      <div className="flex items-center gap-3">
        {showBack && onBack && (
          <button
            type="button"
            onClick={onBack}
            className="w-9 h-9 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface transition-colors"
            title="Back to Dashboard"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
        )}

        <div className="flex items-center gap-2.5">
          <h1 className="font-headline-sm text-sm md:text-base font-semibold text-on-surface line-clamp-1">
            {title}
          </h1>

          {/* Auto-save Status Pill */}
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-uppercase text-[10px] font-semibold border border-black/5 dark:border-white/5">
            {autoSaveStatus === 'saved' && (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Saved</span>
              </>
            )}
            {autoSaveStatus === 'saving' && (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-spin" />
                <span>Saving...</span>
              </>
            )}
            {autoSaveStatus === 'error' && (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                <span>Sync Error</span>
              </>
            )}
          </span>
        </div>
      </div>

      {/* Center: Device Viewport Switcher (Hidden on narrow mobile) */}
      {onDeviceChange && (
        <div className="hidden md:flex items-center p-1 rounded-full bg-surface-container border border-black/5 dark:border-white/5 gap-1">
          <button
            type="button"
            onClick={() => onDeviceChange('phone')}
            className={cn(
              "h-8 px-3.5 rounded-full text-xs font-medium font-inter transition-all flex items-center gap-1.5",
              currentDevice === 'phone'
                ? "bg-surface-container-lowest text-on-surface shadow-sm font-semibold"
                : "text-on-surface-variant hover:text-on-surface"
            )}
            title="Phone Viewport (390px)"
          >
            <span>📱</span>
            <span>Phone 390</span>
          </button>
          <button
            type="button"
            onClick={() => onDeviceChange('tablet')}
            className={cn(
              "h-8 px-3.5 rounded-full text-xs font-medium font-inter transition-all flex items-center gap-1.5",
              currentDevice === 'tablet'
                ? "bg-surface-container-lowest text-on-surface shadow-sm font-semibold"
                : "text-on-surface-variant hover:text-on-surface"
            )}
            title="Tablet Viewport (768px)"
          >
            <span>💻</span>
            <span>Tablet</span>
          </button>
          <button
            type="button"
            onClick={() => onDeviceChange('desktop')}
            className={cn(
              "h-8 px-3.5 rounded-full text-xs font-medium font-inter transition-all flex items-center gap-1.5",
              currentDevice === 'desktop'
                ? "bg-surface-container-lowest text-on-surface shadow-sm font-semibold"
                : "text-on-surface-variant hover:text-on-surface"
            )}
            title="Desktop Viewport (1200px)"
          >
            <span>🖥️</span>
            <span>Desktop</span>
          </button>
        </div>
      )}

      {/* Right: Actions & User Avatar */}
      <div className="flex items-center gap-2.5">
        {onPreview && (
          <Button
            size="sm"
            variant="secondary"
            onClick={onPreview}
            leftIcon={(
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          >
            <span className="hidden sm:inline">Preview</span>
          </Button>
        )}

        {onSubmitReview && (
          <Button
            size="sm"
            variant="primary"
            onClick={onSubmitReview}
          >
            <span>Submit for Review</span>
          </Button>
        )}

        {/* User Avatar with Role Badge */}
        <div className="flex items-center gap-2 pl-2 border-l border-black/5 dark:border-white/5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-secondary/30 to-primary/30 text-primary font-semibold text-xs flex items-center justify-center border border-primary/20">
            {avatarText}
          </div>
          <span className="hidden lg:inline text-[11px] font-semibold font-label-uppercase text-secondary">
            {userRole}
          </span>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
