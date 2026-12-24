# 指南

> 本指南介绍两个相互独立的工具：`uilo-agents-md`（AGENTS.md Builder）与 `@uilo/cli-press`（Uilo Press）。两者各有独立的快速开始、配置与参考文档，可按需单独使用。

## 选择路径

### AGENTS.md Builder

1. [AGENTS.md Builder 快速开始](/zh-CN/guide/agents-md/)：安装、配置、生成并校验 `AGENTS.md` / `CLAUDE.md`。
2. [读取层级与上下文](/zh-CN/guide/agents-md/context)：决定哪些内容内联、哪些设为必读、哪些按需索引。
3. [接入主流 Agent 与 CI](/zh-CN/guide/agents-md/agents)：输出文件、主流代理入口、monorepo 与校验。
4. [已有项目接入](/zh-CN/guide/agents-md/existing-project)：选择公共主题、保留已有规则并迁移生成的入口文档。

### Uilo Press

1. [Uilo Press 快速开始](/zh-CN/guide/press/)：安装、配置并生成包文档或站点文档。
2. [文档站、插件与翻译](/zh-CN/guide/press/site)：站点聚合、产物、自定义插件、翻译与模板。

## 指南目录

### AGENTS.md Builder

- [AGENTS.md Builder 快速开始](/zh-CN/guide/agents-md/)：安装、最小配置、构建与校验。
- [读取层级与上下文](/zh-CN/guide/agents-md/context)：inline / always / 按需索引的差异与选择。
- [接入主流 Agent 与 CI](/zh-CN/guide/agents-md/agents)：`AGENTS.md` / `CLAUDE.md`、代理兼容、monorepo、CI。
- [已有项目接入](/zh-CN/guide/agents-md/existing-project)：选择公共主题、保留已有规则并迁移生成的入口文档。

### Uilo Press

- [Uilo Press 快速开始](/zh-CN/guide/press/)：包文档、站点文档、生成与校验。
- [文档站、插件与翻译](/zh-CN/guide/press/site)：站点聚合、产物、自定义插件、翻译与模板。

### 帮助

- [FAQ 与排障](/zh-CN/guide/faq)：各工具常见错误与排查。

## 关联包

- [工程配置 `@uilo/config`](/zh-CN/packages/config)：统一构建、测试、规则域与 composeConfig 配置。
- [文档站主题 `@uilo/docs-theme`](/zh-CN/packages/docs-theme)：共享 VitePress 主题、表格组件与 Markdown 插件。
- [文档站插件 `@uilo/cli-docs-plugins`](/zh-CN/packages/cli-docs-plugins)：changelog、测试报告与演练场插件。
- [CLI 多语言适配 `@uilo/cli-i18n`](/zh-CN/packages/cli-i18n)：命令行语言检测与语言包加载。

## 参考文档

- [`uilo-agents-md` 参考](/zh-CN/cli/cli-agents-md)：全部配置字段、默认源、CLI、API 与上下文行为。
- [`uilo-press` 参考](/zh-CN/cli/cli-press)：配置、模板、插件、翻译、校验与产物。
- [关联包总览](/zh-CN/packages/)：与 AGENTS.md Builder 和 Uilo Press 配套的工程包。
