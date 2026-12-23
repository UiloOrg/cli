# 文档站、插件与翻译

## 聚合站点配置

站点模式通过 `docs.site` 聚合多个包，并输出 VitePress 页面、sidebar、manifest、缺失报告与 LLM 文档：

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

- `input.entries` 显式列出要发布的包；未列入的包不会生成页面，也不会出现在导航与侧栏。
- `areas` 定义一级分区；`overview` 定义工具总览页；`categories` 控制分组标签与排序。
- `sidebar` / `nav` 可扩展生成结果；手写指南放在 `docs/guide/`、`docs/zh-CN/guide/`，由 VitePress 直接提供。

## 产物与校验

| 配置                                                | 说明                 | 默认路径                                                |
| --------------------------------------------------- | -------------------- | ------------------------------------------------------- |
| `output.pages`                                      | 生成的页面根目录     | `{root}`                                                |
| `output.sidebar` / `output.nav` / `output.manifest` | 侧栏、导航、生成清单 | `{root}/.vitepress`、`{root}/.uilo-docs`                |
| `output.missing`                                    | i18n 缺失报告        | `{root}/i18n-missing.json`                              |
| `output.llms` / `output.llmsFull`                   | LLM 索引与全文       | `{root}/public/llms.txt`、`{root}/public/llms-full.txt` |

```bash
pnpm exec uilo-docs build --root . --readmes   # 生成并校验
pnpm exec uilo-docs check --root . --readmes   # 只读校验（CI）
```

`check` 拒绝重复拼接标题（如 `### Foo### Foo`）和废弃的旧共享规则入口路径引用。生成只清理上一份 `manifest` 记录的页面，不递归删除路由目录。

## 自定义插件与模板

```ts
import { definePlugin } from '@uilo/cli-docs';

export default definePlugin({
  name: 'changelog',
  beforeCollect(ctx) {
    if (!ctx.options.changelog) throw new Error('changelog 插件需要 changelog 字段');
  },
  async render(ctx) {
    const body = ctx.collect(changelogSidebar(ctx.options.changelog));
    ctx.writePage('changelog/index.md', body, {
      title: '更新日志',
      lang: ctx.locale,
    });
  },
  afterRender(ctx) {
    if (ctx.failed()) ctx.diagnostics.push('changelog 插件未执行');
  },
});
```

- `ctx.diagnostics` 用于记录不影响构建的提示；错误与 failed 信息仍需通过 `ctx.write*` 的 `set` / `emit` 写入。
- 通过 `templates: { overview, theme }` 或 CLI `--template` / `--page-template` 覆盖 EJS 模板。模板只访问文档化上下文，且路径必须在仓库内。

## 翻译流程

`translate` 只补 i18n 元数据（组件 description、命令 summary/选项、API 描述等），不补正文 `content/en-US.md`：

```bash
pnpm exec uilo-docs translate --root .
```

未设置 `UILO_DOC_TRANSLATOR` 时只打印待翻译数量和用法，不写文件。最小 translator：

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

需要按工具独立 URL 部署时，优先使用 `@uilo/cli-docs` 已生成的 `sidebar.json`、`manifest.json` 与 `llms*.txt`；不要手改生成物，修复配置或内容源后重新生成。完整配置见 [`uilo-docs` 参考](/zh-CN/cli/cli-docs)。
