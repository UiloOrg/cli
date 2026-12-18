# CI 编排工具 @uilo/cli-ci

[English](https://github.com/UiloOrg/cli-ci/blob/main/README.md) | 简体中文

> 自动生成，请修改包内 `content/zh-CN.md` 后运行 `pnpm docs:gen`。

按固定顺序执行当前仓库已有的检查脚本，缺少的步骤自动跳过。

**何时使用**：在子仓本地或 CI 中统一触发格式、lint、类型、测试与文档检查时使用。

- 分类：命令行
- 起始版本：0.1.0
- 仓库：[UiloOrg/cli-ci](https://github.com/UiloOrg/cli-ci)
- 文档：[uiloorg.github.io/cli/zh-CN/cli/cli-ci](https://uiloorg.github.io/cli/zh-CN/cli/cli-ci)

## 安装

```bash
pnpm add @uilo/cli-ci
```

## 命令

### `uilo-ci`

Uilo 仓库 CI 编排命令行

**用法**：`uilo-ci [options]`

| 选项         | 类型    | 默认值 | 说明             |
| ------------ | ------- | ------ | ---------------- |
| `-r, --root` | string  | —      | 仓库根目录       |
| `-l, --lang` | string  | —      | 输出语言         |
| `-j, --json` | boolean | —      | 以 JSON 输出结果 |

## 使用

在仓库根目录或指定包目录执行：

```bash
pnpm run ci
uilo-ci --root ./packages/demo
```
