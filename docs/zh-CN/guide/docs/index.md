# Docs 快速开始

`@uilo/cli-docs` 是文档生成与校验工具：从 `uilo.config.*`、源码类型/TSDoc/Commander 定义、双语 `content` 与 i18n 生成 README、API 表格、CLI 参考和 VitePress 页面，并用只读 `check` 校验缺口。它是文档内容与产物生成器，不是 VitePress 的替代品，也不提供 Storybook 式交互工作台。

## 何时使用

- 需要从真实源码/TSDoc 生成并聚合文档、同步 README 与 API。
- 维护中英双语并在 CI 中拦截漏译、漏示例、模板错误与死链。
- 不需要交互式组件工作台；纯 TypeScript API 站点可直接使用 TypeDoc。

## 安装与最小使用

```bash
pnpm add -D @uilo/cli-docs
```

在包目录配置 `uilo.config.ts`（单包/独立模式）：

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
# 生成 README 并校验
pnpm exec uilo-docs readme --root .
pnpm exec uilo-docs check --root . --standalone --readmes

# 只读预检（不写盘）
pnpm exec uilo-docs build --root . --dry-run
```

## 文档类型与内容源

- 支持 `component`、`library`、`cli`、`guide` 四类。
- 正文源：`content/zh-CN.md` 与 `content/en-US.md` 成对；组件示例按 `<ExampleKey>.vue` / `<ExampleKey>.en-US.vue` 配对。
- 生成顺序：正文/快速开始在前，自动命令参考与 API 在后；可在 `docs.package.readmeApi: 'collapsible'` 时折叠 README API。
- 双语 i18n 缺失报告写入 `i18n-missing.json`；`UILO_DOC_TRANSLATOR` 可对接外部翻译命令（只补元数据，不补正文）。

## 下一步

- [文档站、插件与翻译](/zh-CN/guide/docs/site)：多包聚合、站点产物、自定义插件、翻译与模板。
- [FAQ 与排障](/zh-CN/guide/faq)。
- [完整配置与 API](/zh-CN/cli/cli-docs)。
