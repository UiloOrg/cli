# @uilo/cli — 子项目规则

> 共享规则：`docs/agents/`（由根仓生成，勿手改）；独立规则：`docs/agents.local/`。
> 本文件写子仓定位、命令与独立规则；共享规则按需生成。

## 定位

CLI 工具集聚合仓（create/dev/build/validate/publish 三级子模块）。

## 命令

```bash
pnpm install
pnpm build
pnpm test
pnpm typecheck
pnpm lint
```

## 改动面 → 先读

- `docs/agents/架构与仓库.md`
- `docs/agents/发布与更新.md`
- `docs/agents/版本与兼容.md`
- `docs/agents/测试框架.md`

## 红线

- 先提交并推送三级子仓，再更新本仓指针。
- CLI 不启动第二份 Electron。
- 测试只放 `tests/`。

## 独立开发

- 共享规则已随仓生成在 `docs/agents/`；独立规则写 `docs/agents.local/`。
- 内部包依赖走私有 registry（M1 内部包分发后可用）；在此之前请在根 workspace 内开发。
