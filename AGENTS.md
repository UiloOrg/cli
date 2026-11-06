# @uilo/cli — 子项目规则

> 规则源：`docs/uilo-rules/`（submodule）。首次 clone 后执行 `git submodule update --init`。
> 本文件只写子仓特有内容；通用规则以规则源为准，不在此复制。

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

- `docs/uilo-rules/docs/agents/架构与仓库.md`
- `docs/uilo-rules/docs/agents/发布与更新.md`
- `docs/uilo-rules/docs/agents/版本与兼容.md`
- `docs/uilo-rules/docs/agents/测试框架.md`

## 红线

- 先提交并推送三级子仓，再更新本仓指针。
- CLI 不启动第二份 Electron。
- 测试只放 `tests/`。

## 独立开发

- 先 `git submodule update --init`；规则在 `docs/uilo-rules/`。
- 内部包依赖走私有 registry（M1 内部包分发后可用）；在此之前请在根 workspace 内开发。
