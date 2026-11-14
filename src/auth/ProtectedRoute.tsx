import React, { useState } from 'react';
import { useSupabaseAuth } from './SupabaseAuthContext';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, loading, signIn, signInWithGoogle } = useSupabaseAuth();
  const [emailInput, setEmailInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 rounded-full border-2 border-primary border-t-transparent animate-spin"></div>
        <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
          Verifying Supabase Session...
        </p>
      </div>
    );
  }

  if (!user) {
    const handleEmailSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!emailInput.trim()) return;
      setIsSubmitting(true);
      await signIn(emailInput.trim());
      setIsSubmitting(false);
    };

    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md p-8 rounded-[28px] bg-surface-container-lowest border border-outline-variant/30 shadow-2xl space-y-6 text-center">
          {/* Logo & Header */}
          <div className="space-y-2">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30">
              <span className="material-symbols-outlined text-2xl">auto_awesome</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 pt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span className="text-[11px] font-semibold text-primary uppercase tracking-widest">
                SUPABASE AUTH GATE
              </span>
            </div>
            <h2 className="text-2xl font-semibold text-on-surface tracking-tight font-display-hero">
              Creator Studio Sign In
            </h2>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Protected route: Please authenticate to access your multi-project workspace, studio canvas, and earnings treasury.
            </p>
          </div>

          {/* Social OAuth Buttons */}
          <div className="space-y-3">
            <Button
              variant="secondary"
              className="w-full justify-center gap-2 border-outline-variant/40"
              onClick={() => signInWithGoogle()}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.04h3.88c2.27-2.09 3.66-5.17 3.66-9.14z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.04c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.27v3.13C3.25 21.36 7.35 24 12 24z"/>
                <path fill="#FBBC05" d="M5.28 14.28c-.25-.72-.38-1.49-.38-2.28s.13-1.56.38-2.28V6.59H1.27C.46 8.21 0 10.05 0 12s.46 3.79 1.27 5.41l4.01-3.13z"/>
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.35 0 3.25 2.64 1.27 6.59l4.01 3.13c.95-2.83 3.6-4.97 6.72-4.97z"/>
              </svg>
              <span>Continue with Google</span>
            </Button>

            <div className="flex items-center gap-2 my-2 text-[11px] text-outline-variant uppercase">
              <div className="h-px bg-outline-variant/30 flex-1"></div>
              <span>or email magic link</span>
              <div className="h-px bg-outline-variant/30 flex-1"></div>
            </div>

            <form onSubmit={handleEmailSubmit} className="space-y-3">
              <Input
                type="email"
                placeholder="creator@wishcraft.app"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                required
                leadingIcon="mail"
              />
              <Button
                type="submit"
                variant="primary"
                className="w-full justify-center"
                disabled={isSubmitting}
              >
                <span>{isSubmitting ? 'Authenticating...' : 'Sign In with Email'}</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Button>
            </form>
          </div>

          {/* Quick Demo Access Bypass */}
          <div className="pt-2 border-t border-outline-variant/20">
            <button
              onClick={() => signIn('elena.vance@wishcraft.app')}
              className="text-xs text-primary hover:underline font-medium flex items-center justify-center gap-1 mx-auto"
            >
              <span className="material-symbols-outlined text-[15px]">verified_user</span>
              <span>Quick Login as Elena Vance (Demo Creator)</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
