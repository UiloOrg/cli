# @uilo/docs-theme

English | [简体中文](https://github.com/UiloOrg/docs-theme/blob/main/README.zh-CN.md)

> Auto-generated. Edit `content/zh-CN.md` in this package, then run `pnpm docs:gen`.

Shared VitePress theme for Uilo documentation sites: generic tables, DocLink, a Markdown table plugin and base styles, reused by cli/runtime/platform sites.

- Category: Tools
- Since: 0.1.0
- Repository: [UiloOrg/docs-theme](https://github.com/UiloOrg/docs-theme)
- Documentation: [uiloorg.github.io/cli/packages/docs-theme](https://uiloorg.github.io/cli/packages/docs-theme)

## Install

```bash
pnpm add @uilo/docs-theme
```

## Usage

```ts
import { defineConfig } from 'vitepress';
import { tableComponentPlugin } from '@uilo/docs-theme/markdown-table';

export default defineConfig({
  themeConfig: { sidebar: [] },
  markdown: { config: (md) => md.use(tableComponentPlugin) },
});
```

The `@uilo/docs-theme/theme` entry extends the VitePress default theme and registers:

- `DocLink`: external documentation references.
- `ContentTable`: unified Markdown table rendering.
- `FunctionTable` / `ValueTable` / `TypesTable` / `ClassTable`: API tables.
- `TypeText`: type text with cross-page type links.

## Boundaries

- Only shared components and styles; no playground or gallery business pages.
- Table cells come from repository Markdown rendering, never user input.
- Column labels follow the current VitePress locale.
