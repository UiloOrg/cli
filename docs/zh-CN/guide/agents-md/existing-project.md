# 已有项目接入 AGENTS.md Builder

适用于已经在使用 `AGENTS.md` / `CLAUDE.md`、仓库内已有手写规则或文档，准备接入 `@uilo/cli-agents-md` 的项目。全新项目从[快速开始](/zh-CN/guide/agents-md/)开始即可。

## 选择公共规则主题

`uilo-agents-md` 不内置规则正文；先按项目情况挂载需要的公共规则主题，不必全量挂载：

| 项目情况                             | 建议主题                                                                     |
| ------------------------------------ | ---------------------------------------------------------------------------- |
| 任意仓库                             | `core`：架构与仓库边界、代码与函数规范、版本与兼容、配置与文档体系           |
| 有单元测试、集成测试、E2E 或 CI 门禁 | `testing`：测试框架、测试环境与纪律、覆盖率、发布前必测                      |
| 浏览器前端、页面或组件库             | `frontend`：样式、组件、文档与示例、国际化、页面、浮层、移动端、状态与骨架屏 |
| 发布 npm 包、应用版本或部署流程      | `release`：发布与更新、运维与发布                                            |
| monorepo、多子仓或并行代理协作       | `workspace`：批处理与子代理并发协作                                          |

- 先接入 `core`，再补充与当前项目直接相关的主题；无关主题会占用按需索引条目。
- 同一 workspace 只挂一种语言版本的公开规则，不要同时挂中文仓和英文仓，否则文档 ID / `name` 会重复并校验失败。

## 1. 安装并创建配置

```bash
pnpm add -D @uilo/cli-agents-md @uilo/config
```

在仓库根创建 `uilo.config.ts`：

```ts
import { defineUiloConfig } from '@uilo/config/docs';
import { defineRulesConfig } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: defineRulesConfig({
    always: ['core/document-system'],
    outputs: ['AGENTS.md', 'CLAUDE.md'],
  }),
});
```

- 省略 `sources` 即使用默认源，已覆盖 `docs/agents`、`docs/agents.custom`、`docs/agents.custom/private`、`docs/agents.project`、`docs/agents.project.custom`、本地规则目录，以及共享/本机非规则目录（`docs/reference|runbooks|records` 与 `docs/*.local`）；非规则生成索引自动排除出扫描，共享索引应加入忽略列表，本机目录不提交。
- 未挂载 `core` 或不需要启动必读时，将 `always` 改为实际存在的文档 ID 或 `[]`；未命中的 `always` 选择器会跳过，但仍建议保持清单准确。
- 继续使用 `uilo.config.*` 的 `rules` 段；旧 `rules.config.*` / `resident` / `skills` 配置不再支持。

## 2. 保留已有规则与入口文档

先迁移，再让构建器生成入口，避免手写内容被覆盖：

| 原有内容                                      | 迁移位置                                                                                                                | 说明                                                     |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 根 `AGENTS.md` / `CLAUDE.md` 里的手写项目约定 | `AGENTS.project.md`（内联、优先级最高）或 `docs/agents.project/*.md`（按需索引）                                        | 只保留项目特有内容；不要复制生成说明、必读门禁或按需索引 |
| `docs/agents` 下已有的手写规则                | 通用内容可继续保留为普通目录；仓库特有内容移动到 `docs/agents.project/`，与公共规则同 ID 的差异放 `docs/agents.custom/` | 公共主题子模块挂载前不要覆盖已有普通文件                 |
| 不能公开的完整规则                            | `docs/agents.custom/private/**/*.md`                                                                                    | 不要求同 ID 或 `项目差异：` 前缀                         |
| 已提交入库的 `AGENTS.md` / `CLAUDE.md`        | 迁移完成后改为 gitignored 生成物                                                                                        | 生成物含本机绝对路径，只在目标机器生成                   |

将旧入口文档改为生成物时，先迁移内容，再停止跟踪并加入忽略：

```bash
git rm --cached AGENTS.md CLAUDE.md
```

```gitignore
/AGENTS.md
/CLAUDE.md
/docs/agents/AGENTS.md
```

若 `CLAUDE.md` 原本与 `AGENTS.md` 内容不同，先把两边差异合并到项目规则源；配置 `outputs: ['AGENTS.md', 'CLAUDE.md']` 后两者由同一次构建生成且内容一致。

## 3. 挂载公共规则主题

`docs/agents` 为空或尚未存在的仓库，可按主题逐个挂载（中文仓示例）：

```bash
mkdir -p docs/agents
git submodule add git@github.com:UiloOrg/agent-rules-core-zh.git docs/agents/core
git submodule add git@github.com:UiloOrg/agent-rules-testing-zh.git docs/agents/testing
git submodule add git@github.com:UiloOrg/agent-rules-frontend-zh.git docs/agents/frontend
git submodule update --init --recursive
```

其他语言使用对应的主题仓（英文规范名为 `agent-rules-<theme>`，不使用 `-zh` 后缀）：

```bash
git submodule add git@github.com:UiloOrg/agent-rules-core.git docs/agents/core
git submodule add git@github.com:UiloOrg/agent-rules-testing.git docs/agents/testing
git submodule update --init --recursive
```

也可以在 `docs/agents` 为空时直接挂载聚合父仓：

```bash
git submodule add git@github.com:UiloOrg/agent-rules-zh.git docs/agents
git submodule update --init --recursive
```

- 已有普通文件占用 `docs/agents` 时，不要直接把父仓挂到该目录；按上面的主题级目录逐个挂载，并先移走冲突文件。
- 已有 `docs/agents/<theme>` 目录时先确认其内容归属，再决定保留为普通目录还是替换为公共主题子模块。
- 不要直接修改公共主题子模块内的文件；更新规则时更新 submodule 指针。

## 4. 写项目差异与私有规则

```text
docs/agents/<theme>/<topic>.md                  # 公共规则（只读挂载）
docs/agents.custom/<theme>/<topic>.md           # 项目差异：与公共规则同路径、同 ID
docs/agents.custom/private/<theme>/<topic>.md   # 不能公开的完整私有规则
docs/agents.project/<topic>.md                  # 本仓独立规则
docs/agents.project.custom/<topic>.md           # 项目规则定制（target = 项目规则）
```

项目差异示例 `docs/agents.custom/core/document-system.md`：

```md
---
name: core-rules-custom
description: 项目差异：在新会话开始、规则冲突或修改规则时使用。
---

# 文档体系（项目差异）

只写本项目相对公共规则的差异。
```

- 差异文件必须与公共规则同相对路径、同文档 ID，`description` 严格为 `项目差异：` + 公共规则原始 `description`。
- `always` 按文档 ID 命中所有分组；`always: ['core/document-system']` 会把公共规则与项目差异同时放入必读门禁。
- 构建器会在按需索引下自动生成强制绑定文本，不需要手工维护。

## 5. 脚本、忽略与 CI

在 `package.json` 加入项目脚本：

```json
{
  "scripts": {
    "rules:build": "uilo-agents-md build",
    "rules:check": "uilo-agents-md check"
  }
}
```

本地与 CI 执行：

```bash
# 生成 AGENTS.md / CLAUDE.md
pnpm rules:build

# 只读校验；不写盘，适合放在提交前与 CI
pnpm rules:check

# 只校验规则源与生成文档一致性
pnpm exec uilo-agents-md check --only rules,agents

# JSON 输出
pnpm exec uilo-agents-md check --only rules,agents --json
```

monorepo 中每个含规则文档的子仓仍需自己的 `uilo.config.*`；在根仓运行：

```bash
pnpm exec uilo-agents-md build --workspace
pnpm exec uilo-agents-md check --only agents --workspace
```

## 验收清单

- [ ] `docs/agents` 只挂载项目需要的主题，且同一 workspace 只有一种语言版本。
- [ ] 旧 `AGENTS.md` / `CLAUDE.md` 中的手写内容已迁入 `AGENTS.project.md` 或 `docs/agents.project/`。
- [ ] 项目差异在 `docs/agents.custom/`，公共主题子模块未被直接修改。
- [ ] 生成的 `AGENTS.md` / `CLAUDE.md` 已加入 `.gitignore` 且未被跟踪。
- [ ] `pnpm rules:build` 可重复执行且无额外差异，`pnpm rules:check` 通过。

更多配置、默认源、`rules.custom` 校验与 API 见 [`uilo-agents-md` 参考](/zh-CN/cli/cli-agents-md)，常见错误见 [FAQ](/zh-CN/guide/faq)。
