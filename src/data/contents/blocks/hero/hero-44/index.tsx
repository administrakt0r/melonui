'use client';

import { useState } from 'react';
import { ArrowRight, Check, Copy, Sparkles, Terminal } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Hero44Props {
  badge?: string;
  headline?: string;
  highlight?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  cliCommand?: string;
  className?: string;
}

const METRICS = [
  { label: 'Registry items', value: '1,180+' },
  { label: 'Edge latency', value: '18ms' },
  { label: 'Bundle trackers', value: '0' },
] as const;

export function Hero44({
  badge = 'New · MelonUI v2 Registry',
  headline = 'Ship polished React UI',
  highlight = 'without the bloat',
  description = 'Copy, install, and own production-ready components, blocks, and dashboards powered by Tailwind CSS v4 and the shadcn CLI.',
  primaryCtaLabel = 'Browse components',
  primaryCtaHref = '#components',
  secondaryCtaLabel = 'Read docs',
  secondaryCtaHref = '#docs',
  cliCommand = 'npx shadcn@latest add @melonui/hero-44',
  className,
}: Hero44Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  return (
    <section
      className={cn(
        'relative isolate w-full overflow-hidden bg-neutral-950 px-6 py-20 text-white sm:px-10 lg:px-16 lg:py-24',
        className,
      )}
    >
      {/* Atmospheric mesh background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 55% at 15% 18%, rgba(16,185,129,0.28), transparent 65%), radial-gradient(50% 45% at 88% 82%, rgba(251,113,133,0.18), transparent 70%), linear-gradient(180deg, #09090b 0%, #0a0a0a 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Left copy */}
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-300">
            <Sparkles className="size-3.5" />
            <span>{badge}</span>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {headline}{' '}
            <span className="bg-linear-to-r from-emerald-300 via-emerald-400 to-teal-200 bg-clip-text text-transparent">
              {highlight}
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={primaryCtaHref}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-emerald-300"
            >
              {primaryCtaLabel}
              <ArrowRight className="size-4" />
            </a>
            <a
              href={secondaryCtaHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              {secondaryCtaLabel}
            </a>
          </div>

          {/* Copyable CLI bar */}
          <button
            type="button"
            onClick={handleCopy}
            className="flex w-full max-w-lg cursor-pointer items-center justify-between gap-3 rounded-2xl border border-white/12 bg-black/50 px-4 py-3 text-left font-mono text-xs text-neutral-200 backdrop-blur-md transition-colors hover:border-emerald-400/40 sm:text-sm"
          >
            <span className="flex min-w-0 items-center gap-2.5 truncate">
              <Terminal className="size-4 shrink-0 text-emerald-400" />
              <span className="truncate">{cliCommand}</span>
            </span>
            {copied ? (
              <Check className="size-4 shrink-0 text-emerald-400" />
            ) : (
              <Copy className="size-4 shrink-0 text-neutral-400" />
            )}
          </button>
        </div>

        {/* Right live preview card */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-white/12 bg-neutral-900/75 p-6 shadow-2xl shadow-black/60 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-emerald-400" />
                <span className="text-xs font-medium text-neutral-200">
                  melonui.pages.dev
                </span>
              </div>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-emerald-300 uppercase">
                Live
              </span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {METRICS.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-white/8 bg-white/5 p-3.5"
                >
                  <div className="text-lg font-semibold text-white tabular-nums sm:text-xl">
                    {m.value}
                  </div>
                  <div className="mt-1 text-[11px] text-neutral-400">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2.5 rounded-2xl border border-white/8 bg-black/40 p-4 font-mono text-xs">
              <div className="text-neutral-500"># Installed cleanly to</div>
              <div className="text-emerald-300">
                src/components/melonui/hero-44.tsx
              </div>
              <div className="text-neutral-400">
                Ready for Tailwind v4 · Dark mode · TypeScript
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero44;
