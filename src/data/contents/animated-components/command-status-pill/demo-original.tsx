import { CommandStatusPill } from './original';

export default function CommandStatusPillDemo() {
  return (
    <div className="flex min-h-[240px] w-full items-center justify-center p-6">
      <CommandStatusPill
        label="Edge network healthy"
        environment="Production"
        branch="main"
        commitSha="ca8a696"
        latencyMs={18}
        region="fra1"
        status="healthy"
      />
    </div>
  );
}
