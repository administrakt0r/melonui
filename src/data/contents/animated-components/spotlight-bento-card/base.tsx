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
  description = 'Serve React components directly from global edge cache with instant CORS-ready JSON installs.',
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
    setCoords({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        'bg-card text-card-foreground border-border group hover:border-primary/40 relative w-full max-w-[360px] overflow-hidden rounded-3xl border p-6 shadow-sm transition-colors duration-300',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0.35,
          background: `radial-gradient(260px circle at ${coords.x}px ${coords.y}px, color-mix(in oklch, var(--primary) 22%, transparent), transparent 68%)`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-2xl">
            {icon ?? <Sparkles className="size-5" />}
          </div>
          {badge && (
            <span className="bg-primary/15 text-primary inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase">
              {badge}
            </span>
          )}
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {description}
          </p>
        </div>
        <div className="border-border mt-auto flex items-end justify-between border-t pt-4">
          <div>
            <div className="text-2xl font-semibold tracking-tight tabular-nums">
              {metric}
            </div>
            <div className="text-muted-foreground text-xs">{metricLabel}</div>
          </div>
          <a
            href={href}
            className="bg-muted text-foreground hover:bg-primary hover:text-primary-foreground inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium transition-colors"
          >
            {ctaLabel}
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
