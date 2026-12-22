# CLI 与工具库

按类别浏览 Uilo CLI 与工程工具库，了解各自用途与适用场景。

## 命令行

### [Uilo 命令行入口](/zh-CN/cli/cli) `CLI`

聚合 create / dev / build / validate / publish 等子应用生命周期命令。

**何时使用**：日常开发、构建、校验与发布子应用时直接使用 uilo 命令。

### [CI 编排工具](/zh-CN/cli/cli-ci) `CLI`

按固定顺序执行当前仓库已有的检查脚本，缺少的步骤自动跳过。

**何时使用**：在子仓本地或 CI 中统一触发格式、lint、类型、测试与文档检查时使用。

### [发布工具](/zh-CN/cli/cli-publish) `CLI`

按版本规则生成变更日志、构建、发布包并打标签与提交。

**何时使用**：需要发布 @uilo 包并同步版本、标签和变更记录时使用。

### [规则文档构建器](/zh-CN/cli/cli-rules) `CLI`

按配置构建 AGENTS.md / CLAUDE.md 规则文档（分组规则索引、可选 skills glob 分组 Skill 索引与本地绝对基准目录），并提供规则与组件结构校验。

**何时使用**：生成规则文档、接入已有 skills 目录、同步子仓索引，或在提交前 / CI 中检查规范时使用。

### [骨架屏生成器](/zh-CN/cli/cli-skeleton) `CLI`

从真实页面 DOM 提取布局形状并生成 Vue 骨架屏组件。

**何时使用**：需要为已有页面快速生成骨架屏时使用。

## 应用开发

### [应用构建工具](/zh-CN/packages/cli-build)

构建 asar、resources 与原生安装包，校验签名并生成增量补丁与内容指纹。

**何时使用**：发布子应用或需要生成安装包与增量更新补丁时使用。

### [应用脚手架](/zh-CN/packages/cli-create)

生成 isolated 子应用的目录、入口、资源与 manifest。

**何时使用**：创建新的 Uilo 子应用时使用。

### [子应用调试器](/zh-CN/packages/cli-dev)

启动本地开发服务器并注入 Hub 与 Launcher 所需的调试信息。

**何时使用**：本地开发与调试子应用时使用。

### [发布前校验](/zh-CN/packages/cli-validate)

校验版本约束、manifest 与资源，阻断不合规产物。

**何时使用**：发布前检查产物合规性，或作为发布流水线的门禁时使用。

## 工程配置

### [工程配置入口](/zh-CN/packages/config)

统一提供构建、测试、代码检查、tsconfig、规则域与组合能力等项目配置。

**何时使用**：新增或调整 Uilo 项目的工具链与共享配置时使用。

## 文档工具链

### [文档生成器](/zh-CN/cli/cli-docs) `CLI`

从配置、TSDoc 与内容源生成组件、函数库、CLI 和指南文档，校验 README、模板与 i18n 缺失。

**何时使用**：生成与校验包/站点的组件、函数库、CLI 与指南文档，按配置产出 README，并可调度外部命令补齐缺失英文 i18n 文案时使用。

### [文档站插件集](/zh-CN/packages/cli-docs-plugins)

为文档站提供 changelog、测试报告与演练场元数据等官方插件。

**何时使用**：文档站需要自动生成变更日志、报告页或组件演练场元数据时使用。

### [文档站主题](/zh-CN/packages/docs-theme)

提供共享 VitePress 主题、基础样式、表格组件与 Markdown 表格插件。

**何时使用**：创建或统一 Uilo 文档站的视觉、布局与通用文档组件时使用。

## 测试与运行时

### [CLI 多语言适配](/zh-CN/packages/cli-i18n)

为命令行工具提供 --lang、环境变量与本地语言包适配，并接入 @uilo/i18n 格式化核心。

**何时使用**：编写需要多语言输出的命令行工具时使用。

### [测试基础设施](/zh-CN/packages/test-utils)

提供隔离目录、条件等待、重试、脱敏、截图高亮与 HTML 报告等共享测试能力。

**何时使用**：编写单元测试或 GUI E2E 测试时使用。
