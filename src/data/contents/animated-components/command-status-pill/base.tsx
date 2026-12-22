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

const STATUS_DOT = {
  healthy: 'bg-primary',
  degraded: 'bg-amber-500',
  deploying: 'bg-sky-500',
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
        'bg-card text-card-foreground border-border w-full max-w-[320px] overflow-hidden rounded-2xl border shadow-sm',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="hover:bg-muted/60 flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors"
      >
        <span className="flex items-center gap-2.5">
          <span className={cn('size-2.5 rounded-full', STATUS_DOT[status])} />
          <span className="text-sm font-medium">{label}</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="bg-muted text-muted-foreground rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums">
            {latencyMs}ms
          </span>
          <ChevronDown
            className={cn(
              'text-muted-foreground size-4 transition-transform duration-200',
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
            className="border-border overflow-hidden border-t"
          >
            <div className="space-y-2.5 px-4 py-3 text-xs">
              <div className="text-muted-foreground flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Globe className="size-3.5" />
                  {environment}
                </span>
                <span className="text-foreground font-mono">{region}</span>
              </div>
              <div className="text-muted-foreground flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <GitBranch className="size-3.5" />
                  Branch
                </span>
                <span className="text-foreground font-mono">{branch}</span>
              </div>
              <div className="text-muted-foreground flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Zap className="size-3.5" />
                  Commit
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="bg-muted text-foreground hover:bg-muted/80 inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[11px] transition-colors"
                >
                  {commitSha}
                  {copied ? (
                    <Check className="text-primary size-3" />
                  ) : (
                    <Copy className="text-muted-foreground size-3" />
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
