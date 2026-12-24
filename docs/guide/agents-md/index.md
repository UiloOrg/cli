# AGENTS.md Builder quick start

`uilo-agents-md` scans repository Markdown (rules, Skills, notes) into standard rule documents: it builds `AGENTS.md` / `CLAUDE.md` and validates them in read-only mode before commits or in CI.

## Install

```bash
pnpm add -D @uilo/cli-agents-md @uilo/config
```

## Configure

Create or update `uilo.config.ts` in the repository root:

```ts
import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  rules: {
    always: ['core/规则体系'],
    outputs: ['AGENTS.md', 'CLAUDE.md'],
    sources: [
      { name: '项目说明', glob: 'AGENTS.project.md', inline: true },
      {
        name: '公共规则',
        desc: 'Read the matching document under the base directory after judging relevance from the description.',
        glob: 'docs/agents/**/*.md',
        exclude: ['**/README.md', '**/AGENTS.md'],
      },
      {
        name: '项目 Skill',
        desc: 'After matching by description, read `<id>/SKILL.md` and its resources under the base directory; skip when unmatched.',
        glob: 'skills/*/SKILL.md',
      },
    ],
  },
});
```

- Omitting `sources` uses built-in defaults (project note, public rules, project rules, local note, local rules).
- To modify defaults, use `composeConfig(defaultRules, ...)` with `ops(append(...))` (see Reference).

## Build and check

```bash
# Generate AGENTS.md / CLAUDE.md
pnpm exec uilo-agents-md build

# Read-only check for CI
pnpm exec uilo-agents-md check

# Monorepo: build / check nested rule repositories
pnpm exec uilo-agents-md build --workspace
pnpm exec uilo-agents-md check --workspace
```

Add generated files to `.gitignore` (commit config and sources, regenerate on the target machine):

```gitignore
/AGENTS.md
/CLAUDE.md
```

## Next

- [Read levels & context](/guide/agents-md/context): choose inline, required or on-demand docs.
- [Agents & CI](/guide/agents-md/agents): entry points and automated checks.
- [Existing project onboarding](/guide/agents-md/existing-project): choose public themes, preserve legacy rules and migrate generated entry files.
- [Full configuration & API](/cli/cli-agents-md).
