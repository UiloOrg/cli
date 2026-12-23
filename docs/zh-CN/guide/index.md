# 指南

> 本指南介绍两个相互独立的工具：`uilo-rules`（规则文档构建器）与 `@uilo/cli-docs`（文档生成器）。两者各有独立的快速开始、配置与参考文档，可按需单独使用。

## 选择路径

### Rules

1. [Rules 快速开始](/zh-CN/guide/rules/)：安装、配置、生成并校验 `AGENTS.md` / `CLAUDE.md`。
2. [读取层级与上下文](/zh-CN/guide/rules/context)：决定哪些内容内联、哪些设为必读、哪些按需索引。
3. [接入主流 Agent 与 CI](/zh-CN/guide/rules/agents)：输出文件、主流代理入口、monorepo 与校验。

### Docs

1. [Docs 快速开始](/zh-CN/guide/docs/)：安装、配置并生成包文档或站点文档。
2. [文档站、插件与翻译](/zh-CN/guide/docs/site)：站点聚合、产物、自定义插件、翻译与模板。

## 指南目录

### Rules

- [Rules 快速开始](/zh-CN/guide/rules/)：安装、最小配置、构建与校验。
- [读取层级与上下文](/zh-CN/guide/rules/context)：inline / always / 按需索引的差异与选择。
- [接入主流 Agent 与 CI](/zh-CN/guide/rules/agents)：`AGENTS.md` / `CLAUDE.md`、代理兼容、monorepo、CI。

### Docs

- [Docs 快速开始](/zh-CN/guide/docs/)：包文档、站点文档、生成与校验。
- [文档站、插件与翻译](/zh-CN/guide/docs/site)：站点聚合、产物、自定义插件、翻译与模板。

### 帮助

- [FAQ 与排障](/zh-CN/guide/faq)：各工具常见错误与排查。

## 关联包

- [工程配置 `@uilo/config`](/zh-CN/packages/config)：统一构建、测试、规则域与 composeConfig 配置。
- [文档站主题 `@uilo/docs-theme`](/zh-CN/packages/docs-theme)：共享 VitePress 主题、表格组件与 Markdown 插件。
- [文档站插件 `@uilo/cli-docs-plugins`](/zh-CN/packages/cli-docs-plugins)：changelog、测试报告与演练场插件。
- [CLI 多语言适配 `@uilo/cli-i18n`](/zh-CN/packages/cli-i18n)：命令行语言检测与语言包加载。

## 参考文档

- [`uilo-rules` 参考](/zh-CN/cli/cli-rules)：全部配置字段、默认源、CLI、API 与上下文行为。
- [`uilo-docs` 参考](/zh-CN/cli/cli-docs)：配置、模板、插件、翻译、校验与产物。
- [关联包总览](/zh-CN/packages/)：与规则构建器和文档生成器配套的工程包。
