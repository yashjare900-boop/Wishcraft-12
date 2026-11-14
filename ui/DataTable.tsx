import React from 'react';
import { cn } from '../src/lib/utils';
import { StatusChip, StatusVariant } from './Chip';
import { Card } from './Card';

export interface LedgerTransaction {
  id: string;
  date: string;
  designName: string;
  customerName: string;
  grossAmount: number;
  platformFee: number; // 20%
  creatorShare: number; // 80%
  status: StatusVariant;
}

export interface DataTableProps {
  transactions: LedgerTransaction[];
  onRowClick?: (tx: LedgerTransaction) => void;
  className?: string;
  currencyPrefix?: string;
}

export const defaultLedgerData: LedgerTransaction[] = [
  {
    id: 'tx_01',
    date: '14 Nov 2026',
    designName: 'Royal Velvet Birthday Wish',
    customerName: 'Aarohi S.',
    grossAmount: 99,
    platformFee: 20,
    creatorShare: 79,
    status: 'completed',
  },
  {
    id: 'tx_02',
    date: '13 Nov 2026',
    designName: 'Midnight Obsidian Anniversary',
    customerName: 'Rohit Verma',
    grossAmount: 149,
    platformFee: 30,
    creatorShare: 119,
    status: 'completed',
  },
  {
    id: 'tx_03',
    date: '12 Nov 2026',
    designName: 'The Golden Truce Keepsake',
    customerName: 'Kavita Patel',
    grossAmount: 99,
    platformFee: 20,
    creatorShare: 79,
    status: 'pending',
  },
  {
    id: 'tx_04',
    date: '11 Nov 2026',
    designName: 'Liquid Velvet Masterpiece',
    customerName: 'Vikram Mehta',
    grossAmount: 299,
    platformFee: 60,
    creatorShare: 239,
    status: 'completed',
  },
  {
    id: 'tx_05',
    date: '10 Nov 2026',
    designName: 'Starlight Memorial Keepsake',
    customerName: 'Devansh K.',
    grossAmount: 149,
    platformFee: 30,
    creatorShare: 119,
    status: 'under_review',
  },
];

export const DataTable: React.FC<DataTableProps> = ({
  transactions = defaultLedgerData,
  onRowClick,
  className,
  currencyPrefix = '₹',
}) => {
  return (
    <Card className={cn("p-0 overflow-hidden", className)}>
      {/* 1. DESKTOP VIEW: Full Structured Table (md:block) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-black/[0.06] dark:border-white/10 bg-surface-container-low/50 dark:bg-surface-container/50">
              <th className="py-3.5 px-6 font-label-uppercase text-[11px] text-on-surface-variant font-semibold">Date</th>
              <th className="py-3.5 px-6 font-label-uppercase text-[11px] text-on-surface-variant font-semibold">Design Name</th>
              <th className="py-3.5 px-6 font-label-uppercase text-[11px] text-on-surface-variant font-semibold">Customer</th>
              <th className="py-3.5 px-6 font-label-uppercase text-[11px] text-on-surface-variant font-semibold text-right">Gross (100%)</th>
              <th className="py-3.5 px-6 font-label-uppercase text-[11px] text-on-surface-variant font-semibold text-right">Platform (20%)</th>
              <th className="py-3.5 px-6 font-label-uppercase text-[11px] text-on-surface-variant font-semibold text-right">Your Payout (80%)</th>
              <th className="py-3.5 px-6 font-label-uppercase text-[11px] text-on-surface-variant font-semibold text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.04] dark:divide-white/5 font-inter text-sm">
            {transactions.map((tx) => (
              <tr
                key={tx.id}
                onClick={() => onRowClick && onRowClick(tx)}
                className="hover:bg-surface-container-low/60 transition-colors cursor-pointer group"
              >
                <td className="py-4 px-6 text-on-surface-variant font-mono text-xs">{tx.date}</td>
                <td className="py-4 px-6 font-medium text-on-surface group-hover:text-primary transition-colors">
                  {tx.designName}
                </td>
                <td className="py-4 px-6 text-on-surface-variant text-xs">{tx.customerName}</td>
                <td className="py-4 px-6 text-right font-mono text-on-surface">{currencyPrefix}{tx.grossAmount}</td>
                <td className="py-4 px-6 text-right font-mono text-outline text-xs">-{currencyPrefix}{tx.platformFee}</td>
                <td className="py-4 px-6 text-right font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                  +{currencyPrefix}{tx.creatorShare}
                </td>
                <td className="py-4 px-6 text-center">
                  <StatusChip status={tx.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 2. MOBILE VIEW: Stacked Card Rows (block md:hidden) */}
      <div className="block md:hidden divide-y divide-black/[0.06] dark:divide-white/10">
        {transactions.map((tx) => (
          <div
            key={tx.id}
            onClick={() => onRowClick && onRowClick(tx)}
            className="p-4 flex items-center justify-between gap-3 hover:bg-surface-container-low transition-colors active:bg-surface-container"
          >
            <div className="flex flex-col text-left space-y-1">
              <span className="font-headline-sm text-sm font-semibold text-on-surface line-clamp-1">
                {tx.designName}
              </span>
              <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                <span>{tx.date}</span>
                <span>•</span>
                <span>{tx.customerName}</span>
              </div>
              <div className="text-[11px] text-outline pt-0.5">
                Gross: {currencyPrefix}{tx.grossAmount} (WishCraft: -{currencyPrefix}{tx.platformFee})
              </div>
            </div>

            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <span className="font-mono text-base font-semibold text-emerald-600 dark:text-emerald-400">
                +{currencyPrefix}{tx.creatorShare}
              </span>
              <StatusChip status={tx.status} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default DataTable;
