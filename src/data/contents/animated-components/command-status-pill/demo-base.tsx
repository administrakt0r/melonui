import { CommandStatusPill } from './base';

export default function CommandStatusPillBaseDemo() {
  return (
    <div className="flex min-h-[240px] w-full items-center justify-center p-6">
      <CommandStatusPill
        label="Deploying preview"
        environment="Preview"
        branch="feat/new-ui"
        commitSha="e448f25"
        latencyMs={31}
        region="lhr1"
        status="deploying"
      />
    </div>
  );
}
