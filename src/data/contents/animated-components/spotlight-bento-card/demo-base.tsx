import { SpotlightBentoCard } from './base';

export default function SpotlightBentoCardBaseDemo() {
  return (
    <div className="flex min-h-[300px] w-full items-center justify-center p-6">
      <SpotlightBentoCard
        title="Theme Tokens"
        description="Adapts automatically to your shadcn CSS variables across light and dark modes."
        badge="New"
        metric="100%"
        metricLabel="Tailwind v4 ready"
        ctaLabel="View tokens"
      />
    </div>
  );
}
