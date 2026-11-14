import React, { useState } from 'react';
import { cn } from '../src/lib/utils';
import { Card } from './Card';

export interface ChartDataPoint {
  label: string;
  value: number;
  secondaryValue?: number;
}

export interface ChartWrapperProps {
  title?: string;
  subtitle?: string;
  data?: ChartDataPoint[];
  periods?: string[];
  activePeriod?: string;
  onPeriodChange?: (p: string) => void;
  currencyPrefix?: string;
  className?: string;
}

export const defaultChartData: ChartDataPoint[] = [
  { label: 'Jan', value: 34200 },
  { label: 'Feb', value: 48500 },
  { label: 'Mar', value: 41200 },
  { label: 'Apr', value: 62400 },
  { label: 'May', value: 58900 },
  { label: 'Jun', value: 71000 },
  { label: 'Jul', value: 65400 },
  { label: 'Aug', value: 84250 },
  { label: 'Sep', value: 79000 },
  { label: 'Oct', value: 92400 },
  { label: 'Nov', value: 88100 },
  { label: 'Dec', value: 104500 },
];

export const ChartWrapper: React.FC<ChartWrapperProps> = ({
  title = 'Revenue Velocity',
  subtitle = 'Volume generated across verified creator pages',
  data = defaultChartData,
  periods = ['30D', '90D', '1Y', 'ALL'],
  activePeriod = '30D',
  onPeriodChange,
  currencyPrefix = '₹',
  className,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const maxValue = Math.max(...data.map(d => d.value), 1);

  return (
    <Card className={cn("p-6 flex flex-col justify-between bg-white dark:bg-[#10101A] border border-black/[0.08] dark:border-white/10 shadow-[0_4px_24px_-4px_rgba(13,14,21,0.06)] rounded-[24px]", className)}>
      {/* Header with Title and Period Pills */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="font-headline-sm text-lg font-bold text-zinc-900 dark:text-zinc-100">
            {title}
          </h3>
          {subtitle && (
            <p className="font-body-sm text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              {subtitle}
            </p>
          )}
        </div>

        {periods && periods.length > 0 && (
          <div className="inline-flex p-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-black/5 dark:border-white/10 gap-1 self-start sm:self-auto">
            {periods.map(p => (
              <button
                key={p}
                type="button"
                onClick={() => onPeriodChange && onPeriodChange(p)}
                className={cn(
                  "px-3 py-1 rounded-full text-xs font-semibold font-inter transition-all",
                  p === activePeriod
                    ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-sm font-bold"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                )}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Chart Canvas Area */}
      <div className="relative w-full h-52 flex items-end justify-between gap-2 pt-8 pb-4">
        {/* Background Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-40">
          <div className="border-b border-dashed border-zinc-300 dark:border-zinc-700" />
          <div className="border-b border-dashed border-zinc-300 dark:border-zinc-700" />
          <div className="border-b border-dashed border-zinc-300 dark:border-zinc-700" />
        </div>

        {data.map((item, index) => {
          const heightPercent = (item.value / maxValue) * 100;
          const isHovered = hoveredIndex === index;

          return (
            <div
              key={item.label}
              className="relative flex-1 h-full flex flex-col justify-end items-center group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Tooltip Hover Bubble */}
              {isHovered && (
                <div className="absolute -top-10 z-20 px-2.5 py-1 rounded-full bg-zinc-900 text-white text-[11px] font-semibold tracking-tight shadow-md whitespace-nowrap animate-in fade-in zoom-in-95 pointer-events-none">
                  {currencyPrefix}{item.value.toLocaleString('en-IN')}
                </div>
              )}

              {/* Bar Fill */}
              <div
                style={{ height: `${Math.max(heightPercent, 8)}%` }}
                className={cn(
                  "w-full max-w-[28px] rounded-t-xl transition-all duration-300 ease-out",
                  isHovered
                    ? "bg-gradient-to-t from-[#7C5CFF] to-[#FF8FB8] shadow-[0_0_16px_rgba(124,92,255,0.45)] scale-y-105"
                    : index === data.length - 1
                    ? "bg-gradient-to-t from-[#7C5CFF] via-[#9B7DFF] to-[#FF8FB8] shadow-md"
                    : "bg-[#E6E0FA] dark:bg-[#251D42] hover:bg-[#D4CBF7] border-t border-x border-[#D4CBF7] dark:border-[#382D60]"
                )}
              />

              {/* Month/Time Label */}
              <span className={cn(
                "font-label-uppercase text-[10px] mt-2 transition-colors select-none font-semibold",
                isHovered ? "text-[#7C5CFF] font-bold" : "text-zinc-600 dark:text-zinc-400"
              )}>
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default ChartWrapper;
