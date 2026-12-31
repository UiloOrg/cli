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
    always: ['core/document-system'],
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

- Omitting `sources` uses built-in defaults (rule sources plus shared/local non-rule sources: `docs/reference|runbooks|records` and `docs/reference.local|runbooks.local|records.local`).
- Non-rule documents declare a separate `index` and required `relatedRules` (the `kind` field has been removed); they attach below matching rule entries and their generated indexes (`docs/reference|runbooks|records|archive/index.md`, or `docs/reference.local|runbooks.local|records.local/index.md` for machine-local docs) are read on demand. Generated index paths are automatically excluded from scanning; shared indexes should be gitignored, and `*.local` content is not committed.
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
/docs/reference/index.md
/docs/runbooks/index.md
/docs/records/index.md
/docs/*.local/
```

## Next

- [Read levels & context](/guide/agents-md/context): choose inline, required or on-demand docs.
- [Agents & CI](/guide/agents-md/agents): entry points and automated checks.
- [Existing project onboarding](/guide/agents-md/existing-project): choose public themes, preserve legacy rules and migrate generated entry files.
- [Full configuration & API](/cli/cli-agents-md).
