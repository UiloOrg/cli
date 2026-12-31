# Adopting AGENTS.md Builder in an existing project

Use this guide when a repository already maintains `AGENTS.md` / `CLAUDE.md`, or already has hand-written rules or documents under `docs/`, and is ready to adopt `@uilo/cli-agents-md`. New projects can start from the [quick start](/guide/agents-md/).

## Choose public rule themes

`uilo-agents-md` does not bundle rule bodies. Mount the public themes that match the project instead of mounting everything:

| Project traits                                         | Recommended themes                                                                                                                         |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Every repository                                       | `core`: architecture and repository boundaries, code and function conventions, versioning and compatibility, configuration and rule system |
| Unit, integration or E2E tests and CI gates            | `testing`: test framework, environment and discipline, coverage, pre-release checklist                                                     |
| Browser frontend, pages or component library           | `frontend`: styles, components, docs and examples, i18n, pages, overlays, mobile, states and skeletons                                     |
| npm package, app version or deployment releases        | `release`: publishing and updates, operations and release                                                                                  |
| Monorepo, multiple sub-repositories or parallel agents | `workspace`: batch operations and sub-agent collaboration                                                                                  |

- Start with `core`, then add only themes directly relevant to the project; unrelated themes still add index entries and context.
- Mount one language version of public rules per workspace. Mounting both Chinese and English sets duplicates document IDs / `name` values and fails validation.

## 1. Install and configure

```bash
pnpm add -D @uilo/cli-agents-md @uilo/config
```

Create `uilo.config.ts` at the repository root:

```ts
import { defineUiloConfig } from '@uilo/config/docs';
import { defineRulesConfig } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: defineRulesConfig({
    always: ['core/document-system'],
    outputs: ['AGENTS.md', 'CLAUDE.md'],
  }),
});
```

- Omitting `sources` uses the built-in defaults, which already cover `docs/agents`, `docs/agents.custom`, `docs/agents.custom/private`, `docs/agents.project`, `docs/agents.project.custom`, local rule directories, and shared/local non-rule directories (`docs/reference|runbooks|records` and `docs/*.local`). Generated non-rule indexes are excluded from scanning automatically and should be gitignored; local directories are not committed.
- If `core` is not mounted or no startup gate is needed, set `always` to existing document IDs or `[]`; unmatched `always` selectors are skipped, but keeping the list accurate is still recommended.
- Keep using the `rules` section of `uilo.config.*`; legacy `rules.config.*` / `resident` / `skills` configurations are no longer supported.

## 2. Preserve existing rules and entry documents

Migrate existing content before generating entry documents so hand-written instructions are not overwritten:

| Existing content                                                   | Destination                                                                                                                                                       | Notes                                                                                               |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Hand-written project conventions in root `AGENTS.md` / `CLAUDE.md` | `AGENTS.project.md` (inline, highest priority) or `docs/agents.project/*.md` (on-demand index)                                                                    | Keep only project-specific instructions; do not copy the build note, required-reading gate or index |
| Existing hand-written rules under `docs/agents`                    | Reusable rules may stay as plain directories; repository-specific rules move to `docs/agents.project/`; overrides sharing a public ID go to `docs/agents.custom/` | Do not overwrite plain files when mounting a public theme submodule                                 |
| Complete rules that cannot be public                               | `docs/agents.custom/private/**/*.md`                                                                                                                              | No matching ID or `项目差异：` prefix required                                                      |
| Committed `AGENTS.md` / `CLAUDE.md`                                | Stop tracking and gitignore after migration                                                                                                                       | Generated outputs contain machine-absolute paths; regenerate on the target machine                  |

After moving the content, stop tracking legacy entry files and ignore generated outputs:

```bash
git rm --cached AGENTS.md CLAUDE.md
```

```gitignore
/AGENTS.md
/CLAUDE.md
/docs/agents/AGENTS.md
```

If the legacy `CLAUDE.md` differed from `AGENTS.md`, merge both sets of differences into the project rule sources first. With `outputs: ['AGENTS.md', 'CLAUDE.md']`, one build generates both files with identical content.

## 3. Mount public rule themes

When `docs/agents` is empty or absent, mount themes individually (canonical English repositories shown):

```bash
mkdir -p docs/agents
git submodule add git@github.com:UiloOrg/agent-rules-core.git docs/agents/core
git submodule add git@github.com:UiloOrg/agent-rules-testing.git docs/agents/testing
git submodule add git@github.com:UiloOrg/agent-rules-frontend.git docs/agents/frontend
git submodule update --init --recursive
```

Chinese repositories append `-zh` to the theme repository name:

```bash
git submodule add git@github.com:UiloOrg/agent-rules-core-zh.git docs/agents/core
git submodule add git@github.com:UiloOrg/agent-rules-testing-zh.git docs/agents/testing
git submodule update --init --recursive
```

When `docs/agents` is empty, you may also mount the public parent repository:

```bash
git submodule add git@github.com:UiloOrg/agent-rules.git docs/agents
git submodule update --init --recursive
```

- If `docs/agents` already contains plain files, mount theme-level submodules instead of the parent repository, and move conflicting files first.
- When `docs/agents/<theme>` already exists, decide whether it stays a plain directory or is replaced by the public theme submodule.
- Never edit files inside public theme submodules; update the submodule pointer when adopting upstream changes.

## 4. Write project overrides and private rules

```text
docs/agents/<theme>/<topic>.md                  # public rules (read-only mount)
docs/agents.custom/<theme>/<topic>.md           # project overrides: same path and ID
docs/agents.custom/private/<theme>/<topic>.md   # complete non-public rules
docs/agents.project/<topic>.md                  # repository-specific rules
docs/agents.project.custom/<topic>.md           # project-rule overrides (target = 项目规则)
```

Example override `docs/agents.custom/core/document-system.md`:

```md
---
name: core-rules-custom
description: 项目差异：在新会话开始、规则冲突或修改规则时使用。
---

# 文档体系（项目差异）

Only describe this project's differences from the public rule.
```

- An override must share the public rule's relative path and document ID, and its `description` must be exactly `项目差异：` plus the original public `description`.
- `always` matches by document ID across groups; `always: ['core/document-system']` puts both the public rule and the project override into the required-reading gate.
- The builder emits the mandatory pairing text automatically under the on-demand index; do not maintain it by hand.

## 5. Scripts, ignore rules and CI

Add scripts to `package.json`:

```json
{
  "scripts": {
    "rules:build": "uilo-agents-md build",
    "rules:check": "uilo-agents-md check"
  }
}
```

Run locally and in CI:

```bash
# Generate AGENTS.md / CLAUDE.md
pnpm rules:build

# Read-only check; safe for pre-commit and CI
pnpm rules:check

# Check only rule sources and generated document consistency
pnpm exec uilo-agents-md check --only rules,agents

# JSON output
pnpm exec uilo-agents-md check --only rules,agents --json
```

In a monorepo, every sub-repository with rule documents still needs its own `uilo.config.*`; run at the root:

```bash
pnpm exec uilo-agents-md build --workspace
pnpm exec uilo-agents-md check --only agents --workspace
```

## Checklist

- [ ] `docs/agents` mounts only the themes the project needs, with one language version per workspace.
- [ ] Hand-written content from legacy `AGENTS.md` / `CLAUDE.md` moved to `AGENTS.project.md` or `docs/agents.project/`.
- [ ] Project overrides live in `docs/agents.custom/`; public theme submodules are not edited directly.
- [ ] Generated `AGENTS.md` / `CLAUDE.md` are gitignored and untracked.
- [ ] `pnpm rules:build` is repeatable with no extra diff, and `pnpm rules:check` passes.

See the [`uilo-agents-md` reference](/cli/cli-agents-md) for configuration, default sources, `rules.custom` validation and APIs, and the [FAQ](/guide/faq) for common errors.
