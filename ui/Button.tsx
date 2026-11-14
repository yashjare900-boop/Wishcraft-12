import React from 'react';
import { cn } from '../src/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'electric' | 'secondary' | 'obsidian' | 'danger' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  disabled,
  ...props
}, ref) => {
  const baseStyles = "inline-flex items-center justify-center font-label-md font-medium rounded-full transition-all duration-200 select-none active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100";

  const sizeStyles = {
    sm: "h-8 px-3 text-xs gap-1.5",
    md: "h-11 px-5 text-sm gap-2",
    lg: "h-12 px-6 text-sm gap-2.5",
  };

  const variantStyles = {
    // Signature Editorial Gradient: Iris Violet to Rose Pink
    primary: "bg-gradient-to-r from-secondary via-[#6E48F0] to-[#E55C8F] text-white shadow-cta-glow hover:shadow-[0_12px_28px_rgba(94,57,224,0.45)] hover:scale-[1.01]",
    // Solid Electric Blue
    electric: "bg-primary hover:bg-primary-container text-white shadow-sm hover:shadow-md",
    // Ghost / Secondary White Pill
    secondary: "bg-surface-container-lowest hover:bg-surface-container text-on-surface border border-black/10 hover:border-black/20 shadow-level-1",
    // Obsidian Dark Pill for dark contrast surfaces
    obsidian: "bg-white/[0.08] hover:bg-white/[0.14] text-white border border-white/15 backdrop-blur-md shadow-sm",
    // Danger
    danger: "bg-error hover:bg-red-700 text-white shadow-sm",
    // Transparent Ghost
    ghost: "bg-transparent hover:bg-surface-container-low text-on-surface hover:text-on-surface-variant",
    // Round Icon Button
    icon: "rounded-full p-2.5 h-10 w-10 bg-surface-container hover:bg-surface-container-high text-on-surface shrink-0",
  };

  return (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      className={cn(
        baseStyles,
        variant !== 'icon' && sizeStyles[size],
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      ) : (
        <>
          {leftIcon && <span className="inline-flex shrink-0 items-center justify-center">{leftIcon}</span>}
          {children}
          {rightIcon && <span className="inline-flex shrink-0 items-center justify-center">{rightIcon}</span>}
        </>
      )}
    </button>
  );
});

Button.displayName = 'Button';
export default Button;
