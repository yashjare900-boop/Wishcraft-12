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
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-black/5 dark:border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#7C5CFF]"></span>
            <span className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-widest">
              COMMUNITY & CREATOR NETWORK
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Referrals & Affiliates
          </h1>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
            Invite fellow designers to WishCraft Creator Studio. Earn perpetual royalties on their template sales.
          </p>
        </div>
      </section>

      {/* Referral Link Hero Card */}
      <div className="p-6 md:p-8 rounded-[24px] bg-white dark:bg-[#10101A] border border-black/[0.08] dark:border-white/10 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold tracking-wider text-[#7C5CFF] uppercase">
              YOUR EXCLUSIVE INVITE LINK
            </span>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mt-0.5">Share your studio invite</h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-bold w-fit">
            10% Perpetual Royalty
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <input
            type="text"
            readOnly
            value={referralLink}
            className="flex-1 h-11 px-4 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-xs text-zinc-900 dark:text-white font-mono border border-black/5 dark:border-white/10 outline-none select-all"
          />
          <button
            onClick={handleCopy}
            className="h-11 px-6 rounded-xl bg-gradient-to-r from-[#7C5CFF] via-[#8B6BFF] to-[#FF8FB8] text-white text-xs font-bold shadow-[0_4px_18px_rgba(124,92,255,0.35)] hover:shadow-[0_6px_22px_rgba(124,92,255,0.5)] active:scale-95 transition-all flex items-center justify-center gap-2 shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">{copied ? 'check' : 'content_copy'}</span>
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Link'}</span>
          </button>
        </div>
      </div>

      {/* Stats Footprint Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#10101A] border border-black/[0.08] dark:border-white/10 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Referred Creators</span>
          <div className="text-2xl font-bold text-zinc-900 dark:text-white">18</div>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">+3 this month</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#10101A] border border-black/[0.08] dark:border-white/10 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Active Published Keepsakes</span>
          <div className="text-2xl font-bold text-zinc-900 dark:text-white">47</div>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">Generating recurring commissions</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#10101A] border border-black/[0.08] dark:border-white/10 shadow-sm space-y-1">
          <span className="text-[10px] font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Lifetime Referral Royalties</span>
          <div className="text-2xl font-bold text-[#7C5CFF] dark:text-[#A78BFA]">₹14,820</div>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">Settled automatically</p>
        </div>
      </div>
    </div>
  );
};
