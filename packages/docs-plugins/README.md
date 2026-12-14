# @uilo/cli-docs-plugins

English | [简体中文](https://github.com/UiloOrg/cli-docs-plugins/blob/main/README.zh-CN.md)

> Auto-generated. Edit `content/zh-CN.md` in this package, then run `pnpm docs:gen`.

Official plugins for `@uilo/cli-docs`: changelog, test reports and playground metadata. Sites import the plugin functions in `uilo.config.ts` and install only what they use.

- Category: Tools
- Since: 0.1.0
- Repository: [UiloOrg/cli-docs-plugins](https://github.com/UiloOrg/cli-docs-plugins)
- Documentation: [uiloorg.github.io/cli/packages/cli-docs-plugins](https://uiloorg.github.io/cli/packages/cli-docs-plugins)

## Install

```bash
pnpm add @uilo/cli-docs-plugins
```

## Plugins

```ts
import { changelog, reports, playground } from '@uilo/cli-docs-plugins';

export default defineUiloConfig({
  docs: {
    site: {
      plugins: [
        changelog({ basePath: 'changelog', files: { 'zh-CN': 'CHANGELOG.zh-CN.md' } }),
        reports({ dataDir: 'docs/public/reports/data', basePath: 'reports' }),
        playground({ output: '.vitepress/playground/meta.ts' }),
      ],
    },
  },
});
```

- `changelog`: reads `CHANGELOG.md` / `CHANGELOG.zh-CN.md` per locale, writes pages and appends a sidebar group.
- `reports`: reads component coverage and status from `index.json` and renders localized report pages.
- `playground`: builds playground `meta.ts` from the props parsed by the core instead of scanning sources again.

## Boundaries

- Plugins only consume `SiteContext.entries` and explicit options and never scan sources themselves.
- Plugins produce content through `writePage` / `emitFile`; the core writes and validates once.
- A failing plugin leaves no partial output; `uilo-docs check` runs plugin `validate` hooks.
