import React from 'react';
import { cn } from '../src/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({
  label,
  helperText,
  error,
  leftIcon,
  rightIcon,
  className,
  id,
  disabled,
  ...props
}, ref) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full space-y-1.5 text-left">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold font-label-md text-on-surface select-none"
        >
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <span className="absolute left-3.5 text-on-surface-variant pointer-events-none flex items-center justify-center">
            {leftIcon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          className={cn(
            "w-full h-12 rounded-[12px] bg-surface-container-low text-on-surface font-inter text-sm px-4 border transition-all duration-150 outline-none placeholder:text-outline/60",
            leftIcon && "pl-10",
            rightIcon && "pr-10",
            error
              ? "border-error focus:ring-4 focus:ring-error/15"
              : "border-black/[0.08] dark:border-white/10 hover:border-black/20 focus:border-primary focus:ring-4 focus:ring-primary/12 dark:bg-surface-container",
            disabled && "opacity-50 cursor-not-allowed bg-surface-container",
            className
          )}
          {...props}
        />

        {rightIcon && (
          <span className="absolute right-3.5 text-on-surface-variant flex items-center justify-center">
            {rightIcon}
          </span>
        )}
      </div>

      {(error || helperText) && (
        <p className={cn(
          "text-xs font-inter pt-0.5",
          error ? "text-error font-medium" : "text-outline"
        )}>
          {error || helperText}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

// ----------------- Textarea Variant -----------------
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({
  label,
  helperText,
  error,
  className,
  id,
  disabled,
  rows = 3,
  ...props
}, ref) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full space-y-1.5 text-left">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold font-label-md text-on-surface select-none"
        >
          {label}
        </label>
      )}

      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        disabled={disabled}
        className={cn(
          "w-full rounded-[12px] bg-surface-container-low text-on-surface font-inter text-sm p-3.5 border transition-all duration-150 outline-none placeholder:text-outline/60 resize-y",
          error
            ? "border-error focus:ring-4 focus:ring-error/15"
            : "border-black/[0.08] dark:border-white/10 hover:border-black/20 focus:border-primary focus:ring-4 focus:ring-primary/12 dark:bg-surface-container",
          disabled && "opacity-50 cursor-not-allowed bg-surface-container",
          className
        )}
        {...props}
      />

      {(error || helperText) && (
        <p className={cn(
          "text-xs font-inter pt-0.5",
          error ? "text-error font-medium" : "text-outline"
        )}>
          {error || helperText}
        </p>
      )}
    </div>
  );
});

Textarea.displayName = 'Textarea';

export default Input;
