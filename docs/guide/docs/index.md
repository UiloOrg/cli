# Docs quick start

`@uilo/cli-docs` generates and validates documentation: it builds READMEs, API tables, CLI references and VitePress pages from `uilo.config.*`, source types/TSDoc/Commander definitions, bilingual `content` and i18n, and checks gaps with read-only `check`. It generates and validates documentation content and artifacts; it is not a VitePress replacement and provides no Storybook-style workbench.

## When to use

- Generate and aggregate docs from real source/TSDoc, and keep README/API tables in sync.
- Maintain Chinese and English and gate missing translations, examples, template errors and broken links in CI.
- Skip interactive component workbenches; use TypeDoc directly for a pure TypeScript API site.

## Install and minimal usage

```bash
pnpm add -D @uilo/cli-docs
```

Configure `uilo.config.ts` in the package (standalone mode):

```ts
import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'cli',
      name: '@uilo/demo-cli',
      slug: 'demo-cli',
      title: { 'zh-CN': '示例命令', 'en-US': 'Demo CLI' },
      summary: { 'zh-CN': '示例命令说明。', 'en-US': 'Demo CLI description.' },
      whenToUse: { 'zh-CN': '需要示例命令时使用。', 'en-US': 'Use when you need the demo CLI.' },
      siteId: 'cli',
      sitePath: 'cli/demo-cli',
    },
  },
});
```

```bash
# Generate README and validate
pnpm exec uilo-docs readme --root .
pnpm exec uilo-docs check --root . --standalone --readmes

# Read-only preflight (no writes)
pnpm exec uilo-docs build --root . --dry-run
```

## Kinds and content sources

- Supports `component`, `library`, `cli` and `guide` kinds.
- Prose sources: paired `content/zh-CN.md` and `content/en-US.md`; component examples pair `<ExampleKey>.vue` / `<ExampleKey>.en-US.vue`.
- Output order: body/quick start first, generated command reference and API after; set `docs.package.readmeApi: 'collapsible'` to fold README API in `<details>`.
- Missing bilingual i18n is written to `i18n-missing.json`; `UILO_DOC_TRANSLATOR` can call an external translator (metadata only, not prose).

## Next

- [Sites, plugins & translation](/guide/docs/site): multi-package sites, outputs, custom plugins, translation and templates.
- [FAQ & troubleshooting](/guide/faq).
- [Full configuration & API](/cli/cli-docs).
