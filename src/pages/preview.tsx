import { Suspense } from 'react';
import { useParams } from 'react-router-dom';
import { dashboards } from '@/data/dashboards';
import { blocks } from '@/data/blocks';
import { templates } from '@/data/templates';
import { registry } from '@/data/animated-components-registry';

export default function PreviewPage() {
  const { type, slug } = useParams<{ type: string; slug: string }>();

  let Component: React.ComponentType<any> | null = null;
  let isAnimated = false;

  if (type === 'dashboard') {
    Component = dashboards.find((d) => d.slug === slug)?.component ?? null;
  } else if (type === 'block') {
    Component = blocks.find((b) => b.slug === slug)?.component ?? null;
  } else if (type === 'template') {
    Component = templates.find((t) => t.slug === slug)?.component ?? null;
  } else if (type === 'animated') {
    const item = registry.find((r) => r.slug === slug);
    Component = item?.component.original ?? item?.component.base ?? null;
    isAnimated = true;
  }

  if (!Component) {
    return (
      <div className="flex h-screen w-full items-center justify-center p-8 text-muted-foreground">
        Preview not found for {type} / {slug}.
      </div>
    );
  }

  if (isAnimated) {
    return (
      <div
        id="preview-root"
        className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-background p-6 text-foreground"
      >
        <Suspense fallback={null}>
          <Component />
        </Suspense>
      </div>
    );
  }

  if (type === 'block') {
    return (
      <div
        id="preview-root"
        className="flex min-h-screen w-full flex-col justify-center overflow-x-hidden bg-background text-foreground"
      >
        <Suspense fallback={null}>
          <Component />
        </Suspense>
      </div>
    );
  }

  return (
    <div
      id="preview-root"
      className="min-h-screen w-full overflow-x-hidden bg-background text-foreground"
    >
      <Suspense fallback={null}>
        <Component />
      </Suspense>
    </div>
  );
}
