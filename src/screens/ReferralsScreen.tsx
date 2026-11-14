import React, { useState } from 'react';

export const ReferralsScreen: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const referralLink = 'https://wishcraft.app/join?ref=elena-vance';

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 pb-16">
      {/* Editorial Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-outline-variant/20">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-tertiary"></span>
            <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-widest font-label-uppercase">
              COMMUNITY & CREATOR NETWORK
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-light text-on-surface tracking-tight font-headline-lg">
            Referrals & Affiliates
          </h1>
          <p className="text-xs text-on-surface-variant mt-1 font-body-md">
            Invite fellow designers to WishCraft Creator Studio. Earn perpetual royalties on their template sales.
          </p>
        </div>
      </section>

      {/* Referral Link Hero Card */}
      <div className="p-6 md:p-8 rounded-[24px] bg-surface-container-lowest border border-outline-variant/30 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-semibold tracking-wider text-primary uppercase">
              YOUR EXCLUSIVE INVITE LINK
            </span>
            <h3 className="text-lg font-semibold text-on-surface mt-0.5">Share your studio invite</h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-semibold w-fit">
            10% Perpetual Royalty
          </span>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            readOnly
            value={referralLink}
            className="flex-1 h-11 px-4 rounded-xl bg-surface-container-low text-xs text-on-surface font-mono border border-outline-variant/30 outline-none"
          />
          <button
            onClick={handleCopy}
            className="h-11 px-5 rounded-xl bg-primary text-white text-xs font-semibold shadow-md shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">{copied ? 'check' : 'content_copy'}</span>
            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>
        </div>
      </div>

      {/* Stats Footprint Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 space-y-1">
          <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Referred Creators</span>
          <div className="text-2xl font-bold text-on-surface">18</div>
          <p className="text-[11px] text-emerald-600 font-medium">+3 this month</p>
        </div>

        <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 space-y-1">
          <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Active Published Keepsakes</span>
          <div className="text-2xl font-bold text-on-surface">47</div>
          <p className="text-[11px] text-on-surface-variant">Generating recurring commissions</p>
        </div>

        <div className="p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 space-y-1">
          <span className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Lifetime Referral Royalties</span>
          <div className="text-2xl font-bold text-primary font-display-numeral">₹14,820</div>
          <p className="text-[11px] text-emerald-600 font-medium">Settled automatically</p>
        </div>
      </div>
    </div>
  );
};
