# @uilo/cli — 子项目规则

> 共用规则与加载顺序：`docs/agents/AGENTS.md`；独立规则：`docs/agents.project/`。
> 本文件只写差异与强制项，不复制通用规则。

## 差异

- 定位：CLI 工具集聚合仓（create/dev/build/validate/publish 三级子模块）。
- 命令：`pnpm install`、`pnpm build`、`pnpm test`、`pnpm typecheck`、`pnpm lint`

## 强制读取

- `docs/agents/core/规则体系.md`（必读：规则分层、读取顺序、归属判定）
- `docs/agents/core/架构与仓库.md`
- `docs/agents/release/发布与更新.md`
- `docs/agents/core/版本与兼容.md`
- `docs/agents/testing/测试框架.md`

## 强制红线

- 批量操作三级子仓（同步指针、批量检查、批量改配置）：无依赖与共享资源冲突时用子代理并发，否则串行；细则见 `docs/agents/core/规则体系.md`。
- 先提交并推送三级子仓，再更新本仓指针。
- CLI 不启动第二份 Electron。
- 测试只放 `tests/`。
