# MelonUI CLI

Connect Codex, Claude Code, or Cursor to the free hosted MelonUI MCP server:

```bash
npx @melonui/cli init --client codex
npx @melonui/cli init --client claude
npx @melonui/cli init --client cursor
```

The command writes a project-scoped MCP configuration. MelonUI MCP is read-only and does not require an API key.

Install any component returned by MCP or found on MelonUI:

```bash
npx @melonui/cli add card-split-accordian
```

For an animated component's theme-token base variant:

```bash
npx @melonui/cli add card-split-accordian --base
```

The CLI uses the public MelonUI shadcn registry, so installed source belongs to your project and can be edited freely.
