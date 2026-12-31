# AGENTS.md Builder 快速开始

`uilo-agents-md` 把仓库里的 Markdown（规则、Skill、说明）统一扫描为规则文档，生成 `AGENTS.md` / `CLAUDE.md`，并在提交前或 CI 中只读校验。

## 安装

```bash
pnpm add -D @uilo/cli-agents-md @uilo/config
```

## 选择配置方式

在仓库根创建/更新 `uilo.config.ts`：

```ts
import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  rules: {
    always: ['core/document-system'],
    outputs: ['AGENTS.md', 'CLAUDE.md'],
    sources: [
      { name: '项目说明', glob: 'AGENTS.project.md', inline: true },
      {
        name: '公共规则',
        desc: '按 description 判断是否与当前任务相关后读取基准目录下对应 `.md` 全文。',
        glob: 'docs/agents/**/*.md',
        exclude: ['**/README.md', '**/AGENTS.md'],
      },
      {
        name: '项目 Skill',
        desc: '按 description 判断任务相关后读取基准目录下 `<id>/SKILL.md` 及其目录内资源；未命中不必读取。',
        glob: 'skills/*/SKILL.md',
      },
    ],
  },
});
```

- 省略 `sources` 时使用内置默认源（规则源 + 共享/本机非规则源：`docs/reference|runbooks|records` 与 `docs/reference.local|runbooks.local|records.local`）。
- 非规则文档通过声明独立 `index` 与必填 `relatedRules` 接入（`kind` 字段已移除），挂在对应规则条目下，独立索引（`docs/reference|runbooks|records|archive/index.md`，本机为 `docs/reference.local|runbooks.local|records.local/index.md`）按需读取；生成索引路径自动排除出扫描，共享索引应加入忽略列表，`*.local` 内容不提交。
- 需要修改默认源时使用 `composeConfig(defaultRules, ...)` 与 `ops(append(...))`（见参考文档）。

## 构建与校验

```bash
# 生成 AGENTS.md / CLAUDE.md
pnpm exec uilo-agents-md build

# 只读校验：不写盘，适合 CI
pnpm exec uilo-agents-md check

# monorepo：同时构建 / 校验嵌套规则仓
pnpm exec uilo-agents-md build --workspace
pnpm exec uilo-agents-md check --workspace
```

将生成物加入 `.gitignore`（推荐只提交配置与文档源，在目标机器重新生成）：

```gitignore
/AGENTS.md
/CLAUDE.md
/docs/reference/index.md
/docs/runbooks/index.md
/docs/records/index.md
/docs/*.local/
```

## 下一步

- [读取层级与上下文](/zh-CN/guide/agents-md/context)：选择 inline、必读或按需文档。
- [接入主流 Agent 与 CI](/zh-CN/guide/agents-md/agents)：代理入口与自动检查。
- [已有项目接入](/zh-CN/guide/agents-md/existing-project)：选择公共主题、保留已有规则并迁移生成的入口文档。
- [完整配置与 API](/zh-CN/cli/cli-agents-md)。
