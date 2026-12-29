# CLI & Libraries

Browse Uilo CLIs and engineering libraries by category to find the right tool for each task.

## CLI

### [AGENTS.md Builder](/cli/cli-agents-md) `CLI`

Builds AGENTS.md / CLAUDE.md rule documents from configured document sources (inline bodies, required-reading gate, rule on-demand index, subordinate pointers for non-rule documents and separate generated indexes) and provides rule and component structure checks.

**When to use**: Use to build rule documents, adopt public rule themes or onboard an existing project, manage reference/runbook/record documents by layer, index existing Skill or document directories, sync sub-repository indexes, or check conventions before commits or in CI.

### [Skeleton Generator](/cli/cli-skeleton) `CLI`

Extracts visible layout shapes from a real page DOM and emits JSON or a ready-to-mount USkeleton Vue skeleton component.

**When to use**: Use to generate loading placeholders matching the real layout of an existing page, or to generate a USkeleton component offline from local HTML.

## Project Config

### [Project Config](/packages/config)

Unified project configuration for build, test, linting, tsconfig, rule domains and composition.

**When to use**: Use when adding or changing toolchain and shared configuration for a Uilo project.

## Docs Toolchain

### [Uilo Press](/cli/cli-press) `CLI`

Generates component, library, CLI and guide docs from config, TSDoc and content sources, validating READMEs, templates and missing i18n.

**When to use**: Use to generate and validate component, library, CLI and guide docs for packages or sites, produce README files from config, and dispatch an external command to fill missing English i18n copy.

### [Docs Theme](/packages/docs-theme)

Shared VitePress theme with base styles, table components and the Markdown table plugin.

**When to use**: Use when creating or aligning the look, layout and shared components of Uilo docs sites.

### [Docs Plugins](/packages/cli-docs-plugins)

Official docs-site plugins for changelogs, test reports and playground metadata.

**When to use**: Use when a docs site needs generated changelogs, report pages or component playground metadata.

## Testing & Runtime

### [CLI i18n Adapter](/packages/cli-i18n)

Adds --lang, environment-variable and local bundle support to CLI tools on top of the @uilo/i18n core.

**When to use**: Use when building CLI tools that need localized output.
