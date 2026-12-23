# Guide

> This guide covers two independent tools: `uilo-rules` (rules document builder) and `@uilo/cli-docs` (docs generator). Each has its own quick start, configuration and reference; use either one on its own.

## Choose a path

### Rules

1. [Rules quick start](/guide/rules/): install, configure, build and check `AGENTS.md` / `CLAUDE.md`.
2. [Read levels & context](/guide/rules/context): decide what is inline, required reading or indexed on demand.
3. [Agents & CI](/guide/rules/agents): output files, mainstream agent entry points, monorepo and checks.

### Docs

1. [Docs quick start](/guide/docs/): install, configure and generate package or site documentation.
2. [Sites, plugins & translation](/guide/docs/site): site aggregation, outputs, custom plugins, translation and templates.

## Guide contents

### Rules

- [Rules quick start](/guide/rules/): install, minimal config, build and check.
- [Read levels & context](/guide/rules/context): inline / always / on-demand index.
- [Agents & CI](/guide/rules/agents): `AGENTS.md` / `CLAUDE.md`, agent compatibility, monorepo, CI.

### Docs

- [Docs quick start](/guide/docs/): package docs, site docs, generation and validation.
- [Sites, plugins & translation](/guide/docs/site): site aggregation, outputs, custom plugins, translation and templates.

### Help

- [FAQ & troubleshooting](/guide/faq): common errors for each tool.

## Related packages

- [Project config `@uilo/config`](/packages/config): shared build, test, rules-domain and composeConfig setup.
- [Docs theme `@uilo/docs-theme`](/packages/docs-theme): shared VitePress theme, table components and Markdown plugins.
- [Docs plugins `@uilo/cli-docs-plugins`](/packages/cli-docs-plugins): changelog, test-report and playground plugins.
- [CLI i18n `@uilo/cli-i18n`](/packages/cli-i18n): CLI locale detection and message loading.

## Reference

- [`uilo-rules` reference](/cli/cli-rules): complete configuration, default sources, CLI, API and context behavior.
- [`uilo-docs` reference](/cli/cli-docs): configuration, templates, plugins, translation, validation and outputs.
- [Related packages overview](/packages/): engineering packages used alongside the rules builder and docs generator.
