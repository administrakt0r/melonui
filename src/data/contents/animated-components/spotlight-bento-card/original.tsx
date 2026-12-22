'use client';

import { useState, type MouseEvent, type ReactNode } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SpotlightBentoCardProps {
  title?: string;
  description?: string;
  badge?: string;
  metric?: string;
  metricLabel?: string;
  href?: string;
  ctaLabel?: string;
  icon?: ReactNode;
  className?: string;
}

export function SpotlightBentoCard({
  title = 'Edge Registry',
  description = 'Serve 1,180+ React components directly from global edge cache with instant CORS-ready JSON installs.',
  badge = 'New',
  metric = '18ms',
  metricLabel = 'p95 response',
  href = '#registry',
  ctaLabel = 'Explore registry',
  icon,
  className,
}: SpotlightBentoCardProps) {
  const [coords, setCoords] = useState({ x: 180, y: 120 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        'group relative w-full max-w-[360px] overflow-hidden rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition-colors duration-300 hover:border-emerald-500/40 dark:border-white/10 dark:bg-neutral-950',
        className,
      )}
    >
      {/* Pointer-tracking radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0.45,
          background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(16, 185, 129, 0.18), transparent 68%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            {icon ?? <Sparkles className="size-5" />}
          </div>
          {badge && (
            <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-300">
              {badge}
            </span>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {description}
          </p>
        </div>

        <div className="mt-auto flex items-end justify-between border-t border-neutral-200/80 pt-4 dark:border-white/10">
          <div>
            <div className="text-2xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">
              {metric}
            </div>
            <div className="text-xs text-neutral-500 dark:text-neutral-400">
              {metricLabel}
            </div>
          </div>

          <a
            href={href}
            className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-900 transition-colors group-hover:border-emerald-500/40 group-hover:bg-emerald-500/10 group-hover:text-emerald-700 dark:border-white/10 dark:bg-white/5 dark:text-neutral-100 dark:group-hover:text-emerald-300"
          >
            {ctaLabel}
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
