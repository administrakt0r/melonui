'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, Copy, GitBranch, Globe, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CommandStatusPillProps {
  label?: string;
  environment?: string;
  branch?: string;
  commitSha?: string;
  latencyMs?: number;
  region?: string;
  status?: 'healthy' | 'degraded' | 'deploying';
  className?: string;
}

const STATUS_STYLES = {
  healthy: {
    dot: 'bg-emerald-500',
    ring: 'bg-emerald-400',
    badge:
      'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  },
  degraded: {
    dot: 'bg-amber-500',
    ring: 'bg-amber-400',
    badge:
      'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  },
  deploying: {
    dot: 'bg-sky-500',
    ring: 'bg-sky-400',
    badge: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300',
  },
} as const;

export function CommandStatusPill({
  label = 'All systems live',
  environment = 'Production',
  branch = 'main',
  commitSha = 'ca8a696',
  latencyMs = 24,
  region = 'fra1',
  status = 'healthy',
  className,
}: CommandStatusPillProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const style = STATUS_STYLES[status];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(commitSha);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  return (
    <motion.div
      layout
      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      className={cn(
        'w-full max-w-[320px] overflow-hidden rounded-2xl border border-neutral-200 bg-white/95 shadow-lg shadow-black/5 backdrop-blur-md dark:border-white/10 dark:bg-neutral-900/95 dark:shadow-black/40',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-neutral-50/80 dark:hover:bg-white/5"
      >
        <span className="flex items-center gap-2.5">
          <span className="relative flex size-2.5">
            <span
              className={cn(
                'absolute inline-flex h-full w-full animate-ping rounded-full opacity-70',
                style.ring,
              )}
            />
            <span
              className={cn('relative inline-flex size-2.5 rounded-full', style.dot)}
            />
          </span>
          <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
            {label}
          </span>
        </span>
        <span className="flex items-center gap-2">
          <span
            className={cn(
              'rounded-full border px-2 py-0.5 text-[11px] font-medium tabular-nums',
              style.badge,
            )}
          >
            {latencyMs}ms
          </span>
          <ChevronDown
            className={cn(
              'size-4 text-neutral-400 transition-transform duration-200',
              open && 'rotate-180',
            )}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="details"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="overflow-hidden border-t border-neutral-200/80 dark:border-white/10"
          >
            <div className="space-y-2.5 px-4 py-3 text-xs">
              <div className="flex items-center justify-between text-neutral-600 dark:text-neutral-400">
                <span className="flex items-center gap-1.5">
                  <Globe className="size-3.5" />
                  {environment}
                </span>
                <span className="font-mono text-neutral-900 dark:text-neutral-200">
                  {region}
                </span>
              </div>
              <div className="flex items-center justify-between text-neutral-600 dark:text-neutral-400">
                <span className="flex items-center gap-1.5">
                  <GitBranch className="size-3.5" />
                  Branch
                </span>
                <span className="font-mono text-neutral-900 dark:text-neutral-200">
                  {branch}
                </span>
              </div>
              <div className="flex items-center justify-between text-neutral-600 dark:text-neutral-400">
                <span className="flex items-center gap-1.5">
                  <Zap className="size-3.5" />
                  Commit
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-neutral-200 bg-neutral-100 px-2 py-0.5 font-mono text-[11px] text-neutral-900 transition-colors hover:bg-neutral-200 dark:border-white/10 dark:bg-white/5 dark:text-neutral-100 dark:hover:bg-white/10"
                >
                  {commitSha}
                  {copied ? (
                    <Check className="size-3 text-emerald-500" />
                  ) : (
                    <Copy className="size-3 text-neutral-400" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
