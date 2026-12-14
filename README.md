# @uilo/cli

> Uilo 子应用工具链聚合入口

## 安装

```bash
pnpm add -D @uilo/cli
```

## 使用

```bash
pnpm exec uilo --help
```

## 用途

工具链聚合仓：汇总 create/dev/build/validate/publish、工程配置与规则校验。

## 命令

| 命令             | 说明     |
| ---------------- | -------- |
| `pnpm build`     | 构建     |
| `pnpm typecheck` | 类型检查 |
| `pnpm lint`      | 代码检查 |
| `pnpm test`      | 运行测试 |
| `pnpm format`    | 格式化   |

## 环境变量

无。

## 子包

- `packages/create` → `@uilo/cli-create`
- `packages/dev` → `@uilo/cli-dev`
- `packages/build` → `@uilo/cli-build`
- `packages/validate` → `@uilo/cli-validate`
- `packages/publish` → `@uilo/cli-publish`
- `packages/config` → `@uilo/config`
- `packages/rules` → `@uilo/cli-rules`

## 规则与克隆

- 共用规则：`docs/agents/AGENTS.md`；本仓差异：`AGENTS.md`。
- 独立克隆需带规则 submodule：`git clone --recurse-submodules <repo>`。
- 规则只在规则子仓修改，本仓只更新 submodule 指针。
