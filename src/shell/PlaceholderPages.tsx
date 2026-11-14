import React from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { StatusChip } from '../../ui/Chip';

interface PlaceholderPageProps {
  onNewDesign?: () => void;
}

export const OverviewPlaceholder: React.FC<PlaceholderPageProps> = ({ onNewDesign }) => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Editorial Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-outline-variant/20">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-widest font-label-uppercase">
              STUDIO OVERVIEW • SPRING EDITION
            </span>
          </div>
          <h1 className="text-3xl font-light text-on-surface tracking-tight font-headline-lg">
            Overview
          </h1>
          <p className="text-xs text-on-surface-variant mt-1 font-body-md">
            Welcome to your creator headquarters. Monitor live wish engagement, active links, and analytics.
          </p>
        </div>

        {onNewDesign && (
          <Button variant="primary" onClick={onNewDesign} size="sm">
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>New design</span>
          </Button>
        )}
      </div>

      {/* Placeholder Container */}
      <Card className="p-10 text-center border-dashed border-2 border-outline-variant/40 space-y-3 bg-surface-container-low/50">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl">
          <span className="material-symbols-outlined text-3xl">dashboard</span>
        </div>
        <h3 className="text-lg font-semibold text-on-surface">Overview Page Placeholder</h3>
        <p className="text-xs text-on-surface-variant max-w-md mx-auto">
          Working shell navigation active. Page content for hero metric cards, flagship crafts, and recent wishes will mount here.
        </p>
        <div className="flex justify-center gap-2 pt-2">
          <StatusChip status="draft" />
          <span className="text-xs text-on-surface-variant font-mono">Route: /overview</span>
        </div>
      </Card>
    </div>
  );
};

export const MyDesignsPlaceholder: React.FC<PlaceholderPageProps> = ({ onNewDesign }) => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-outline-variant/20">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-widest font-label-uppercase">
              CREATOR STUDIO / ARCHIVE
            </span>
          </div>
          <h1 className="text-3xl font-light text-on-surface tracking-tight font-headline-lg">
            My designs
          </h1>
          <p className="text-xs text-on-surface-variant mt-1 font-body-md">
            Bespoke digital experiences & micro-portals crafted for high-touch personal milestones.
          </p>
        </div>

        {onNewDesign && (
          <Button variant="primary" onClick={onNewDesign} size="sm">
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>New design</span>
          </Button>
        )}
      </div>

      <Card className="p-10 text-center border-dashed border-2 border-outline-variant/40 space-y-3 bg-surface-container-low/50">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center text-2xl">
          <span className="material-symbols-outlined text-3xl">palette</span>
        </div>
        <h3 className="text-lg font-semibold text-on-surface">My Designs Hub Placeholder</h3>
        <p className="text-xs text-on-surface-variant max-w-md mx-auto">
          Working shell navigation active. Multi-project card grid, status filters, search, and context actions will mount here.
        </p>
        <div className="flex justify-center gap-2 pt-2">
          <StatusChip status="draft" />
          <span className="text-xs text-on-surface-variant font-mono">Route: /designs</span>
        </div>
      </Card>
    </div>
  );
};

export const EarningsPlaceholder: React.FC = () => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-outline-variant/20">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-widest font-label-uppercase">
              FINANCIAL LEDGER & PAYOUTS
            </span>
          </div>
          <h1 className="text-3xl font-light text-on-surface tracking-tight font-headline-lg">
            Earnings
          </h1>
          <p className="text-xs text-on-surface-variant mt-1 font-body-md">
            Automated settlement via instant UPI treasury with 80% creator payout share.
          </p>
        </div>
      </div>

      <Card className="p-10 text-center border-dashed border-2 border-outline-variant/40 space-y-3 bg-surface-container-low/50">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center text-2xl">
          <span className="material-symbols-outlined text-3xl">payments</span>
        </div>
        <h3 className="text-lg font-semibold text-on-surface">Earnings & Treasury Placeholder</h3>
        <p className="text-xs text-on-surface-variant max-w-md mx-auto">
          Working shell navigation active. Available balance card, revenue velocity charts, and transaction tables will mount here.
        </p>
        <div className="flex justify-center gap-2 pt-2">
          <StatusChip status="draft" />
          <span className="text-xs text-on-surface-variant font-mono">Route: /earnings</span>
        </div>
      </Card>
    </div>
  );
};

export const ReferralsPlaceholder: React.FC = () => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-outline-variant/20">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
            <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-widest font-label-uppercase">
              COMMUNITY & AFFILIATES
            </span>
          </div>
          <h1 className="text-3xl font-light text-on-surface tracking-tight font-headline-lg">
            Referrals
          </h1>
          <p className="text-xs text-on-surface-variant mt-1 font-body-md">
            Invite fellow creators and earn perpetual royalties on their marketplace design sales.
          </p>
        </div>
      </div>

      <Card className="p-10 text-center border-dashed border-2 border-outline-variant/40 space-y-3 bg-surface-container-low/50">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-tertiary/10 text-tertiary flex items-center justify-center text-2xl">
          <span className="material-symbols-outlined text-3xl">group_add</span>
        </div>
        <h3 className="text-lg font-semibold text-on-surface">Referrals & Affiliates Placeholder</h3>
        <p className="text-xs text-on-surface-variant max-w-md mx-auto">
          Working shell navigation active. Referral link generator, tier badges, and commission splits will mount here.
        </p>
        <div className="flex justify-center gap-2 pt-2">
          <StatusChip status="draft" />
          <span className="text-xs text-on-surface-variant font-mono">Route: /referrals</span>
        </div>
      </Card>
    </div>
  );
};

export const MorePlaceholder: React.FC = () => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-outline-variant/20">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
            <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-widest font-label-uppercase">
              WORKSPACE CONFIGURATION
            </span>
          </div>
          <h1 className="text-3xl font-light text-on-surface tracking-tight font-headline-lg">
            More
          </h1>
          <p className="text-xs text-on-surface-variant mt-1 font-body-md">
            Configure integrations, API keys, developer webhooks, and theme settings.
          </p>
        </div>
      </div>

      <Card className="p-10 text-center border-dashed border-2 border-outline-variant/40 space-y-3 bg-surface-container-low/50">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-outline/10 text-on-surface-variant flex items-center justify-center text-2xl">
          <span className="material-symbols-outlined text-3xl">more_horiz</span>
        </div>
        <h3 className="text-lg font-semibold text-on-surface">More & Settings Placeholder</h3>
        <p className="text-xs text-on-surface-variant max-w-md mx-auto">
          Working shell navigation active. Profile settings, webhook triggers, API keys, and studio audit logs will mount here.
        </p>
        <div className="flex justify-center gap-2 pt-2">
          <StatusChip status="draft" />
          <span className="text-xs text-on-surface-variant font-mono">Route: /more</span>
        </div>
      </Card>
    </div>
  );
};
