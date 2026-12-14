# @uilo/cli

[English](https://github.com/UiloOrg/cli/blob/main/README.md) | 简体中文

> 自动生成，请修改包内 `content/zh-CN.md` 后运行 `pnpm docs:gen`。

Uilo 子应用工具链聚合入口：汇总 create/dev/build/validate/publish、工程配置与规则校验。

- 分类：命令行
- 起始版本：0.1.2
- 仓库：[UiloOrg/cli](https://github.com/UiloOrg/cli)
- 文档：[uiloorg.github.io/cli/zh-CN/](https://uiloorg.github.io/cli/zh-CN/)

## 安装

```bash
pnpm add @uilo/cli
```

## 使用

```bash
pnpm exec uilo --help
```

## 包含

- `create`：子应用脚手架。
- `dev`：本地调试。
- `build`：asar、resources 与原生安装包构建。
- `validate`：版本、manifest 与资源校验。
- `publish`：发布与更新产物。
- `config` / `rules` / `docs`：工程配置、规则校验与文档生成。
