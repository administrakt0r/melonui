import { SpotlightBentoCard } from './original';

export default function SpotlightBentoCardDemo() {
  return (
    <div className="flex min-h-[300px] w-full items-center justify-center p-6">
      <SpotlightBentoCard
        title="Edge Registry"
        description="Install 1,180+ React components directly from a zero-downtime Cloudflare Pages registry."
        badge="New"
        metric="18ms"
        metricLabel="p95 global latency"
        ctaLabel="Explore registry"
      />
    </div>
  );
}
