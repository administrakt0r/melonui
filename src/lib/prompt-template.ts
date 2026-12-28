import type { ComponentFile, PlatformType } from './types';

export interface PromptTemplateData {
  componentName: string;
  files: ComponentFile[];
  dependencies: string[];
  description?: string;
}

function generateCodeFilesSection(files: ComponentFile[]): string {
  const demoFile = files.find((f) => f.name === 'demo.tsx');
  const componentFiles = files.filter((f) => f.name !== 'demo.tsx');

  let codeSection = '';

  // Add demo file first if it exists
  if (demoFile) {
    codeSection += `demo.tsx\n${demoFile.content}\n\n`;
  }

  // Then add component files
  componentFiles.forEach((file) => {
    codeSection += `${file.name}\n${file.content}\n\n`;
  });

  return codeSection.trim();
}

function generateDependenciesSection(dependencies: string[]): string {
  if (dependencies.length === 0) return '';

  const packages = dependencies
    .map((dep) => {
      // Extract package name without version
      const atIndex = dep.lastIndexOf('@');
      if (atIndex > 0) {
        return dep.substring(0, atIndex);
      }
      return dep;
    })
    .join(' ');

  const installCmd = `npm install ${packages}`;

  return `npm: ${installCmd}
yarn: ${installCmd.replace('npm install', 'yarn add')}
pnpm: ${installCmd.replace('npm install', 'pnpm add')}
bun: ${installCmd.replace('npm install', 'bun add')}`;
}

function generateAntigravityPrompt(data: PromptTemplateData): string {
  const codeFiles = generateCodeFilesSection(data.files);
  const deps = generateDependenciesSection(data.dependencies);

  return `Integrate the "${data.componentName}" MelonUI React component into this workspace.

Requirements:
- Inspect the existing project structure (package manager, Tailwind CSS, TypeScript, shadcn/ui aliases in tsconfig.json / components.json) and match its conventions.
- Place the component files under the project's UI components directory (default: \`src/components/melonui/\` or \`components/ui/\`) and adjust relative/alias imports cleanly.
- Verify TypeScript compilation after adding the files.

${deps ? `Install required packages first:\n\`\`\`bash\n${deps}\n\`\`\`\n\n` : ''}Component source files:
\`\`\`tsx
${codeFiles}
\`\`\``;
}

function generateCodexPrompt(data: PromptTemplateData): string {
  const codeFiles = generateCodeFilesSection(data.files);
  const deps = generateDependenciesSection(data.dependencies);

  return `Add the "${data.componentName}" MelonUI React component to this repository.

Instructions:
1. Detect the package manager and install any missing dependencies.
2. Add the files below under the project's component directory (e.g. \`src/components/melonui/\` or \`components/ui/\`), updating import paths to match \`tsconfig.json\`.
3. Ensure Tailwind CSS and TypeScript types check cleanly without errors.

${deps ? `Dependencies:\n\`\`\`bash\n${deps}\n\`\`\`\n\n` : ''}Files:
\`\`\`tsx
${codeFiles}
\`\`\``;
}

function generateClaudePrompt(data: PromptTemplateData): string {
  const codeFiles = generateCodeFilesSection(data.files);
  const deps = generateDependenciesSection(data.dependencies);

  return `Integrate the "${data.componentName}" MelonUI component into this React + TypeScript + Tailwind CSS project.

Steps:
1. Check \`package.json\` and install any missing dependencies below.
2. Create the component files in the appropriate UI components folder (e.g. \`src/components/melonui/\` or \`components/ui/\`) and fix any path aliases to match the project.
3. Wire up a clean export and verify the build/typecheck passes.

${deps ? `Install dependencies:\n\`\`\`bash\n${deps}\n\`\`\`\n\n` : ''}Component files:
\`\`\`tsx
${codeFiles}
\`\`\``;
}

function generateOpenCodePrompt(data: PromptTemplateData): string {
  const codeFiles = generateCodeFilesSection(data.files);
  const deps = generateDependenciesSection(data.dependencies);

  return `Add the "${data.componentName}" MelonUI React component to this codebase.

Checklist:
- Install missing packages using the workspace's package manager.
- Save the files under the project's components directory (\`src/components/melonui/\` or \`components/ui/\`) and align imports with existing aliases.
- Confirm TypeScript and Tailwind CSS compile cleanly.

${deps ? `Install dependencies:\n\`\`\`bash\n${deps}\n\`\`\`\n\n` : ''}Source:
\`\`\`tsx
${codeFiles}
\`\`\``;
}

export function generateAllPrompts(
  data: PromptTemplateData,
): Record<PlatformType, string> {
  return {
    ANTIGRAVITY: generateAntigravityPrompt(data),
    CODEX: generateCodexPrompt(data),
    CLAUDE: generateClaudePrompt(data),
    OPENCODE: generateOpenCodePrompt(data),
  };
}

export function generatePromptForPlatform(
  platform: PlatformType,
  data: PromptTemplateData,
): string {
  switch (platform) {
    case 'ANTIGRAVITY':
      return generateAntigravityPrompt(data);
    case 'CODEX':
      return generateCodexPrompt(data);
    case 'CLAUDE':
      return generateClaudePrompt(data);
    case 'OPENCODE':
      return generateOpenCodePrompt(data);
    default:
      return '';
  }
}

export const PLATFORM_INFO: Record<
  PlatformType,
  { icon: string; name: string; invertClass?: string }
> = {
  ANTIGRAVITY: {
    icon: '/brand/antigravity-logo-icon.svg',
    name: 'Antigravity',
    invertClass: '',
  },
  CODEX: {
    icon: '/brand/codex-logo-icon.svg',
    name: 'Codex',
    invertClass: 'dark:invert',
  },
  CLAUDE: {
    icon: '/brand/claude-logo.webp',
    name: 'Claude',
    invertClass: '',
  },
  OPENCODE: {
    icon: '/brand/opencode-logo-icon.svg',
    name: 'OpenCode',
    invertClass: 'dark:invert',
  },
};

export const PLATFORMS: PlatformType[] = [
  'ANTIGRAVITY',
  'CODEX',
  'CLAUDE',
  'OPENCODE',
];

// Re-export types
export type { PlatformType } from './types';
