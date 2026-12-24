# 接入主流 Agent 与 CI

## 输出文件与代理兼容

`outputs` 默认只生成 `AGENTS.md`；同时支持多个代理时配置：

```ts
export default defineUiloConfig({
  rules: {
    always: [],
    outputs: ['AGENTS.md', 'CLAUDE.md'],
  },
});
```

| 产物        | 典型消费者                                         | 说明                                                                                                            |
| ----------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `AGENTS.md` | Codex、Kilo Code、Cursor 等读取 `AGENTS.md` 的代理 | 默认输出，通用入口                                                                                              |
| `CLAUDE.md` | Claude Code                                        | Claude Code 也读取 `AGENTS.md`，但同目录两者同时存在时优先 `CLAUDE.md`。放进同一 `outputs` 数组即可保持内容一致 |

不要一份手改、一份生成；索引与门禁中的路径是绝对路径，推荐只提交配置与规则源，在目标机器执行 `build`。

## 主流代理接入要点

| Agent                               | 规则入口                                                   | 原生 skills 目录（可选）                                     |
| ----------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------ |
| Kilo Code                           | `AGENTS.md`                                                | `.kilo/skills/<name>/SKILL.md`，也默认读取 `.agents/skills/` |
| Claude Code                         | `CLAUDE.md`（无 `CLAUDE.md` 时可读 `AGENTS.md`）           | `.claude/skills/<name>/SKILL.md`                             |
| 读取 `AGENTS.md` 的代理（如 Codex） | `AGENTS.md`                                                | 按代理自己的项目 skills 目录挂载                             |
| 其它工具                            | 将其项目 instructions 指向生成的 `AGENTS.md` / `CLAUDE.md` | 按工具配置挂载                                               |

`uilo-agents-md` 只负责把规则与 Skill 文档构建成标准入口文档；不负责把规则同步到各工具私有目录，这类分发可与 rulesync / Ruler 等工具组合。

## CI 与 monorepo

```bash
# CI 只读校验（单进程聚合规则、组件结构等检查）
pnpm exec uilo-agents-md check

# 只校验指定 facet，并输出机器可读 JSON
pnpm exec uilo-agents-md check --only rules,agents --json

# monorepo 同时校验嵌套规则仓
pnpm exec uilo-agents-md check --only agents --workspace --json

# 本地生成（不要在 CI 中用 build 代替 check）
pnpm exec uilo-agents-md build
pnpm exec uilo-agents-md build --workspace
```

- 子仓需要各自的 `uilo.config.*`；在根仓运行 `--workspace`。
- 规则文档修改后需重新 `build`，`check` 会报告“产物与规则源不一致”。
- 详见 [`uilo-agents-md` 参考](/zh-CN/cli/cli-agents-md) 与 [FAQ](/zh-CN/guide/faq)。
