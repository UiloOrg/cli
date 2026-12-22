# CLI & Libraries

Browse Uilo CLIs and engineering libraries by category to find the right tool for each task.

## CLI

### [Uilo CLI Entry](/cli/cli) `CLI`

Aggregates child-app lifecycle commands: create, dev, build, validate and publish.

**When to use**: Use the uilo command for day-to-day child-app development, build, validation and release.

### [CI Orchestrator](/cli/cli-ci) `CLI`

Runs existing check scripts of a repository in a fixed order and skips missing ones.

**When to use**: Use locally or in CI to run format, lint, type, test and docs checks consistently.

### [Release CLI](/cli/cli-publish) `CLI`

Runs the release flow: changelog, build, publish, tags and commits according to version rules.

**When to use**: Use when releasing an @uilo package with version, tag and changelog updates.

### [Rules Builder](/cli/cli-rules) `CLI`

Builds AGENTS.md / CLAUDE.md rule documents from config (grouped rule indexes, optional skills glob-groups Skill indexes and local absolute base directories) and provides rule and component structure checks.

**When to use**: Use to build rule documents, index an existing skills directory, sync sub-repository indexes, or check conventions before commits or in CI.

### [Skeleton Generator](/cli/cli-skeleton) `CLI`

Extracts layout shapes from a live page DOM and renders a Vue skeleton component.

**When to use**: Use when you need a skeleton screen for an existing page.

## App Lifecycle

### [App Builder](/packages/cli-build)

Builds asar, resources and native installers with signature checks, incremental patches and content fingerprints.

**When to use**: Use when releasing a child app or producing installers and incremental update patches.

### [App Scaffolder](/packages/cli-create)

Generates an isolated child app's layout, entry, resources and manifest.

**When to use**: Use when creating a new Uilo child app.

### [Dev Runner](/packages/cli-dev)

Starts the local dev server with Hub and Launcher debugging info injected.

**When to use**: Use for local development and debugging of a child app.

### [Validate CLI](/packages/cli-validate)

Validates version constraints, manifests and resources to block non-compliant artifacts.

**When to use**: Use before release to verify artifacts, or as a gate in release pipelines.

## Project Config

### [Project Config](/packages/config)

Unified project configuration for build, test, linting, tsconfig, rule domains and composition.

**When to use**: Use when adding or changing toolchain and shared configuration for a Uilo project.

## Docs Toolchain

### [Docs Generator](/cli/cli-docs) `CLI`

Generates component, library, CLI and guide docs from config, TSDoc and content sources, validating READMEs, templates and missing i18n.

**When to use**: Use to generate and validate component, library, CLI and guide docs for packages or sites, produce README files from config, and dispatch an external command to fill missing English i18n copy.

### [Docs Plugins](/packages/cli-docs-plugins)

Official docs-site plugins for changelogs, test reports and playground metadata.

**When to use**: Use when a docs site needs generated changelogs, report pages or component playground metadata.

### [Docs Theme](/packages/docs-theme)

Shared VitePress theme with base styles, table components and the Markdown table plugin.

**When to use**: Use when creating or aligning the look, layout and shared components of Uilo docs sites.

## Testing & Runtime

### [CLI i18n Adapter](/packages/cli-i18n)

Adds --lang, environment-variable and local bundle support to CLI tools on top of the @uilo/i18n core.

**When to use**: Use when building CLI tools that need localized output.

### [Test Utils](/packages/test-utils)

Shared test infrastructure: isolated directories, condition waiting, retries, redaction, screenshot highlights and HTML reports.

**When to use**: Use when writing unit tests or GUI E2E tests.
