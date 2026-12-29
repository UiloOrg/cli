# CLI 与工具库

按类别浏览 Uilo CLI 与工程工具库，了解各自用途与适用场景。

## 命令行

### [AGENTS.md Builder](/zh-CN/cli/cli-agents-md) `CLI`

按配置的文档源构建 AGENTS.md / CLAUDE.md 规则文档（inline 正文、必读门禁、规则按需索引、非规则文档从属指针与独立生成索引），并提供规则与组件结构校验。

**何时使用**：生成规则文档、接入公共规则主题或接入已有项目、分层管理参考/手册/记录文档、接入已有 Skill 或其他文档目录、同步子仓索引，或在提交前 / CI 中检查规范时使用。

### [骨架屏生成器](/zh-CN/cli/cli-skeleton) `CLI`

从真实页面 DOM 提取可见布局形状，生成 JSON 或可直接挂载的 USkeleton Vue 骨架屏组件。

**何时使用**：需要为已有页面生成与真实布局一致的加载占位，或从本地 HTML 离线生成 USkeleton 组件时使用。

## 工程配置

### [工程配置入口](/zh-CN/packages/config)

统一提供构建、测试、代码检查、tsconfig、规则域与组合能力等项目配置。

**何时使用**：新增或调整 Uilo 项目的工具链与共享配置时使用。

## 文档工具链

### [Uilo Press](/zh-CN/cli/cli-press) `CLI`

从配置、TSDoc 与内容源生成组件、函数库、CLI 和指南文档，校验 README、模板与 i18n 缺失。

**何时使用**：生成与校验包/站点的组件、函数库、CLI 与指南文档，按配置产出 README，并可调度外部命令补齐缺失英文 i18n 文案时使用。

### [文档站主题](/zh-CN/packages/docs-theme)

提供共享 VitePress 主题、基础样式、表格组件与 Markdown 表格插件。

**何时使用**：创建或统一 Uilo 文档站的视觉、布局与通用文档组件时使用。

### [文档站插件集](/zh-CN/packages/cli-docs-plugins)

为文档站提供 changelog、测试报告与演练场元数据等官方插件。

**何时使用**：文档站需要自动生成变更日志、报告页或组件演练场元数据时使用。

## 测试与运行时

### [CLI 多语言适配](/zh-CN/packages/cli-i18n)

为命令行工具提供 --lang、环境变量与本地语言包适配，并接入 @uilo/i18n 格式化核心。

**何时使用**：编写需要多语言输出的命令行工具时使用。
