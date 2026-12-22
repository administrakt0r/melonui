import { cn } from '@/lib/utils';

interface NewBadgeProps {
  className?: string;
  label?: string;
}

export function NewBadge({ className, label = 'New' }: NewBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2 py-0.5 text-[10px] leading-none font-semibold tracking-wide text-emerald-700 uppercase dark:border-emerald-400/35 dark:bg-emerald-500/20 dark:text-emerald-300',
        className,
      )}
    >
      {label}
    </span>
  );
}
