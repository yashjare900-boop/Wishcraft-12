import React, { useState } from 'react';
import { useEarnings } from '../hooks/useEarnings';
import { MOCK_RAZORPAY } from '../services/dataService';

export const EarningsScreen: React.FC = () => {
  const { orders, payouts, summary, loading, error, refresh, requestPayout } = useEarnings();
  const [activePeriod, setActivePeriod] = useState<'7d' | '30d' | '90d'>('30d');
  const [activeFilter, setActiveFilter] = useState<'all' | 'completed' | 'pending'>('all');
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [upiIdInput, setUpiIdInput] = useState('elena.vance@okhdfcbank');
  const [withdrawAmount, setWithdrawAmount] = useState('50000');
  const [isProcessing, setIsProcessing] = useState(false);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  const filteredOrders = orders.filter((o) => {
    if (activeFilter === 'completed') return o.status === 'completed';
    if (activeFilter === 'pending') return o.status === 'pending';
    return true;
  });

  const handleWithdrawSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(withdrawAmount);
    if (!amt || amt <= 0 || amt > summary.availableBalanceINR) {
      alert('Please enter a valid withdrawal amount up to your available balance.');
      return;
    }
    setIsProcessing(true);
    try {
      const payout = await requestPayout(amt, upiIdInput.trim());
      setIsWithdrawModalOpen(false);
      setSuccessNotice(`Payout of ₹${amt.toLocaleString('en-IN')} successfully initiated! UTR: ${payout.utr || 'UTR-MOCK-RZP'}`);
      setTimeout(() => setSuccessNotice(null), 6000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  // Mock bar heights for 7D / 30D / 90D
  const chartBars = activePeriod === '7d' 
    ? [
        { label: 'M', height: '38%', value: '₹3,400' },
        { label: 'T', height: '52%', value: '₹5,200' },
        { label: 'W', height: '44%', value: '₹4,100' },
        { label: 'T', height: '68%', value: '₹7,800' },
        { label: 'F', height: '82%', value: '₹9,400' },
        { label: 'S', height: '94%', value: '₹12,800' },
        { label: 'S', height: '76%', value: '₹8,900' }
      ]
    : activePeriod === '30d'
    ? [
        { label: 'W1', height: '42%', value: '₹18,200' },
        { label: 'W2', height: '64%', value: '₹26,400' },
        { label: 'W3', height: '78%', value: '₹34,100' },
        { label: 'W4', height: '92%', value: '₹42,800' }
      ]
    : [
        { label: 'Jan', height: '54%', value: '₹68,000' },
        { label: 'Feb', height: '72%', value: '₹89,200' },
        { label: 'Mar', height: '95%', value: '₹1,24,000' }
      ];

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 pb-16">
      {/* ================= EDITORIAL HEADER (DESKTOP & MOBILE) ================= */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-outline-variant/20">
        <div className="flex flex-col max-w-xl">
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-widest font-label-uppercase">
              Financial Ledger / Treasury
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-light text-on-surface tracking-tight font-headline-lg">
            Earnings & Payouts
          </h1>
          <p className="text-xs text-on-surface-variant mt-1 font-body-md">
            Direct automated settlement via instant UPI treasury with 80% creator payout share.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-on-surface-variant">
          <span className="text-outline">Auto-payout scheduled for</span>
          <span className="px-2.5 py-1 rounded-lg bg-surface-container-high font-semibold text-on-surface">
            May 01, 2025
          </span>
        </div>
      </section>

      {/* Success Notification Alert */}
      {successNotice && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center justify-between animate-in fade-in">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">verified</span>
            <span>{successNotice}</span>
          </div>
          <button onClick={() => setSuccessNotice(null)} className="text-emerald-600 hover:underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Razorpay Sandbox Mode Banner */}
      {MOCK_RAZORPAY && (
        <div className="px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 text-xs text-primary font-medium flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px]">info</span>
            <span>Razorpay Sandbox Simulation active: All UPI settlement flows simulate real instant UTR transfers until Phase 8.</span>
          </div>
          <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-primary text-white">
            MOCK MODE
          </span>
        </div>
      )}

      {/* ================= COMMAND GRID: HERO CARD & METRICS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Obsidian Hero Available to Withdraw Card (Left 5-col on desktop) */}
        <div className="lg:col-span-5 relative overflow-hidden rounded-[24px] bg-[#0B0B12] text-white p-6 shadow-xl border border-white/10 flex flex-col justify-between">
          {/* Ambient Glows */}
          <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-gradient-to-br from-secondary/30 to-primary/20 blur-3xl pointer-events-none"></div>

          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-outline-variant">
                AVAILABLE TO WITHDRAW
              </span>
              <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 text-white/90 text-[11px] font-medium border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                Direct UPI / Bank
              </span>
            </div>

            {/* Giant Numeral */}
            <div className="flex items-baseline gap-1 pt-1">
              <span className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-none font-display-numeral">
                ₹{summary.availableBalanceINR.toLocaleString('en-IN')}
              </span>
              <span className="text-white/40 text-sm font-normal">.00</span>
            </div>

            {/* Withdraw Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setIsWithdrawModalOpen(true)}
                className="w-full relative group overflow-hidden rounded-full py-3.5 px-6 font-semibold text-white bg-gradient-to-r from-[#7C5CFF] via-[#8B6BFF] to-[#FF8FB8] shadow-[0_8px_24px_rgba(124,92,255,0.4)] hover:shadow-[0_12px_28px_rgba(124,92,255,0.55)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-xs md:text-sm tracking-wide"
              >
                <span className="material-symbols-outlined text-[18px]">account_balance_wallet</span>
                <span>Withdraw to Bank</span>
                <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-0.5">arrow_forward</span>
              </button>
            </div>

            {/* Stats Footprint Row matching Stitch */}
            <div className="pt-2 flex items-center justify-between bg-white/[0.04] rounded-2xl px-4 py-3 border border-white/5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                <div className="flex flex-col">
                  <span className="text-[10.5px] text-white/50">Pending</span>
                  <span className="text-xs font-semibold text-white/90">₹{summary.pendingPayoutsINR.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <div className="w-px h-6 bg-white/10"></div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <div className="flex flex-col">
                  <span className="text-[10.5px] text-white/50">Lifetime</span>
                  <span className="text-xs font-semibold text-white/90">₹{summary.lifetimeEarningsINR.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Bar Chart Card (Right 7-col on desktop) */}
        <div className="lg:col-span-7 rounded-[24px] bg-white dark:bg-[#10101A] p-6 shadow-sm border border-black/[0.08] dark:border-white/10 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-base font-bold text-zinc-900 dark:text-white">Revenue volume</span>
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">+28.4% vs last cycle</span>
            </div>

            {/* Timeframe Toggle matching Stitch */}
            <div className="flex items-center p-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-black/5 dark:border-white/10">
              <button
                type="button"
                onClick={() => setActivePeriod('7d')}
                className={`px-3 py-1 rounded-full text-xs transition-colors ${activePeriod === '7d' ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm font-bold' : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white font-semibold'}`}
              >
                7D
              </button>
              <button
                type="button"
                onClick={() => setActivePeriod('30d')}
                className={`px-3 py-1 rounded-full text-xs transition-colors ${activePeriod === '30d' ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm font-bold' : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white font-semibold'}`}
              >
                30D
              </button>
              <button
                type="button"
                onClick={() => setActivePeriod('90d')}
                className={`px-3 py-1 rounded-full text-xs transition-colors ${activePeriod === '90d' ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm font-bold' : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white font-semibold'}`}
              >
                90D
              </button>
            </div>
          </div>

          {/* Dynamic Interactive Bars with High-Contrast Colors */}
          <div className="pt-2">
            <div className="h-44 w-full flex items-end justify-between gap-3 px-2">
              {chartBars.map((bar, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer relative">
                  {/* Tooltip on Hover */}
                  <span className="absolute -top-7 px-2 py-0.5 rounded-full bg-zinc-900 text-white text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-md z-20">
                    {bar.value}
                  </span>
                  <div
                    className={`w-full rounded-full transition-all duration-300 ${
                      idx === chartBars.length - 1
                        ? 'bg-gradient-to-t from-[#7C5CFF] to-[#FF8FB8] shadow-[0_0_16px_rgba(124,92,255,0.45)]'
                        : 'bg-gradient-to-t from-[#C4B7F5] to-[#A593F2] dark:from-[#3B2D6B] dark:to-[#634DB8] group-hover:from-[#7C5CFF] group-hover:to-[#FF8FB8] group-hover:shadow-[0_0_12px_rgba(124,92,255,0.3)]'
                    }`}
                    style={{ height: bar.height }}
                  />
                  <span className="text-[11px] text-zinc-700 dark:text-zinc-300 font-bold">
                    {bar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================= RECENT SALES / TRANSACTIONS LEDGER ================= */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 px-1">
          <div className="flex items-baseline gap-2">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight">Recent sales</h2>
            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              {filteredOrders.length} SETTLED TRANSACTIONS
            </span>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl border border-black/5 dark:border-white/10 text-xs">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1 rounded-lg transition-colors font-semibold ${activeFilter === 'all' ? 'bg-white dark:bg-zinc-900 font-bold text-zinc-900 dark:text-white shadow-sm' : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'}`}
            >
              All
            </button>
            <button
              onClick={() => setActiveFilter('completed')}
              className={`px-3 py-1 rounded-lg transition-colors font-semibold ${activeFilter === 'completed' ? 'bg-white dark:bg-zinc-900 font-bold text-emerald-600 dark:text-emerald-400 shadow-sm' : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'}`}
            >
              Completed
            </button>
            <button
              onClick={() => setActiveFilter('pending')}
              className={`px-3 py-1 rounded-lg transition-colors font-semibold ${activeFilter === 'pending' ? 'bg-white dark:bg-zinc-900 font-bold text-amber-600 dark:text-amber-400 shadow-sm' : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'}`}
            >
              Pending
            </button>
          </div>
        </div>

        {/* Transactions List matching Stitch Rows */}
        <div className="flex flex-col rounded-[24px] bg-white dark:bg-[#10101A] p-2 shadow-sm border border-black/[0.08] dark:border-white/10 divide-y divide-black/5 dark:divide-white/5">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="group flex items-center justify-between p-3.5 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors duration-150"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-zinc-100 dark:bg-zinc-800 relative border border-black/5 dark:border-white/10">
                  <div className="w-full h-full bg-gradient-to-br from-[#7C5CFF]/20 via-[#FF8FB8]/15 to-transparent flex items-center justify-center text-[#7C5CFF] font-bold text-sm">
                    {order.projectTitle.charAt(0)}
                  </div>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-bold text-zinc-900 dark:text-white truncate group-hover:text-[#7C5CFF] transition-colors">
                    {order.projectTitle}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400 truncate mt-0.5 font-medium">
                    Purchased by {order.customerName} • 80% creator net
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 flex-shrink-0">
                <span className="text-xs text-zinc-500 dark:text-zinc-400 hidden sm:inline font-medium">
                  {order.timeAgo}
                </span>
                <div className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 ${
                  order.status === 'completed'
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                    : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30'
                }`}>
                  <span>+₹{order.creatorShareINR.toFixed(2)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= WITHDRAW TO BANK MODAL ================= */}
      {isWithdrawModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsWithdrawModalOpen(false)} />
          <div className="relative w-full max-w-md rounded-3xl bg-surface-container-lowest p-6 shadow-2xl border border-outline-variant/30 space-y-5 z-10">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[10px] font-semibold tracking-wider text-primary uppercase">
                  INSTANT TREASURY SETTLEMENT
                </div>
                <h3 className="text-xl font-semibold text-on-surface mt-0.5">Withdraw to Bank / UPI</h3>
              </div>
              <button onClick={() => setIsWithdrawModalOpen(false)} className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant">
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>

            <form onSubmit={handleWithdrawSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-semibold text-on-surface-variant uppercase mb-1">
                  ENTER UPI ID
                </label>
                <input
                  type="text"
                  value={upiIdInput}
                  onChange={(e) => setUpiIdInput(e.target.value)}
                  placeholder="e.g. name@okhdfcbank"
                  required
                  className="w-full h-11 px-4 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-semibold text-on-surface-variant uppercase">
                    AMOUNT (INR ₹)
                  </label>
                  <span className="text-[11px] text-primary">
                    Max: ₹{summary.availableBalanceINR.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  type="number"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  max={summary.availableBalanceINR}
                  min={100}
                  required
                  className="w-full h-11 px-4 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs text-on-surface font-semibold focus:outline-none focus:border-primary"
                />
              </div>

              <div className="p-3 rounded-xl bg-surface-container-low text-[11px] text-on-surface-variant space-y-1">
                <div className="flex justify-between">
                  <span>Gross Payout:</span>
                  <span className="font-semibold text-on-surface">₹{parseFloat(withdrawAmount || '0').toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Transfer Fee (WishCraft Treasury):</span>
                  <span className="text-emerald-600 font-semibold">₹0.00 (Free)</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-xs font-semibold shadow-lg shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50"
              >
                {isProcessing ? 'Processing UPI Transfer...' : 'Confirm Instant Withdrawal'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
