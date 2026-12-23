# Sites, plugins & translation

## Site configuration

Site mode aggregates packages through `docs.site` and writes VitePress pages, sidebar, manifest, missing reports and LLM docs:

```ts
import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    site: {
      siteId: 'cli',
      title: { 'zh-CN': 'Uilo CLI', 'en-US': 'Uilo CLI' },
      readmes: true,
      input: {
        entries: [
          { dir: 'packages/rules', group: 'cli' },
          { dir: 'packages/docs', group: 'cli' },
        ],
      },
      output: { root: 'docs' },
      routes: { cli: 'cli', library: 'packages', component: 'components', guide: 'guide' },
      areas: [
        {
          id: 'cli',
          path: 'cli',
          title: { 'zh-CN': '工程工具', 'en-US': 'Engineering Tools' },
          kinds: ['cli'],
        },
      ],
    },
  },
});
```

- `input.entries` explicitly lists published packages; packages not listed produce no pages and are hidden from navigation and sidebars.
- `areas` defines top-level sections; `overview` defines the all-tools overview; `categories` controls group labels and order.
- `sidebar` / `nav` extend generated shapes; hand-written guides live under `docs/guide/` and `docs/zh-CN/guide/` and are served directly by VitePress.

## Outputs and validation

| Option                                              | Purpose                              | Default                                                 |
| --------------------------------------------------- | ------------------------------------ | ------------------------------------------------------- |
| `output.pages`                                      | Generated page root                  | `{root}`                                                |
| `output.sidebar` / `output.nav` / `output.manifest` | Sidebar, nav and generation manifest | `{root}/.vitepress`, `{root}/.uilo-docs`                |
| `output.missing`                                    | i18n missing report                  | `{root}/i18n-missing.json`                              |
| `output.llms` / `output.llmsFull`                   | LLM index and full docs              | `{root}/public/llms.txt`, `{root}/public/llms-full.txt` |

```bash
pnpm exec uilo-docs build --root . --readmes   # Generate and validate
pnpm exec uilo-docs check --root . --readmes   # Read-only check (CI)
```

`check` rejects concatenated duplicate headings (such as `### Foo### Foo`) and references to the removed legacy shared-rule entry path. Generation only cleans pages recorded in the previous `manifest` and never recursively deletes route directories.

## Custom plugins and templates

```ts
import { definePlugin } from '@uilo/cli-docs';

export default definePlugin({
  name: 'changelog',
  beforeCollect(ctx) {
    if (!ctx.options.changelog) throw new Error('changelog plugin requires changelog options');
  },
  async render(ctx) {
    const body = ctx.collect(changelogSidebar(ctx.options.changelog));
    ctx.writePage('changelog/index.md', body, {
      title: 'Changelog',
      lang: ctx.locale,
    });
  },
  afterRender(ctx) {
    if (ctx.failed()) ctx.diagnostics.push('changelog plugin did not run');
  },
});
```

- Use `ctx.diagnostics` for non-fatal notes; write errors/failed state through `ctx.write*` with `set` / `emit`.
- Override EJS templates with `templates: { overview, theme }` or CLI `--template` / `--page-template`. Templates only access documented context and must stay inside the repository.

## Translation

`translate` fills i18n metadata only (component descriptions, command summaries/options, API descriptions) and never prose `content/en-US.md`:

```bash
pnpm exec uilo-docs translate --root .
```

Without `UILO_DOC_TRANSLATOR` it only prints the pending count and usage, writing nothing. Minimal translator:

```js
// scripts/translate.mjs
let stdin = '';
for await (const chunk of process.stdin) stdin += chunk;
const request = JSON.parse(stdin);
const translations = Object.fromEntries(
  request.entries.map((entry) => [entry.key, `[en] ${entry.source}`]),
);
process.stdout.write(JSON.stringify({ translations }));
```

```bash
UILO_DOC_TRANSLATOR='node scripts/translate.mjs' pnpm exec uilo-docs translate --root .
```

Prefer the generated `sidebar.json`, `manifest.json` and `llms*.txt` when deploying per-tool URLs; never edit generated outputs, fix sources/config and regenerate. See the [`uilo-docs` reference](/cli/cli-docs) for all options.
