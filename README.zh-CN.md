# Uilo 命令行入口 @uilo/cli

[English](https://github.com/UiloOrg/cli/blob/main/README.md) | 简体中文

> 自动生成，请修改包内 `content/zh-CN.md` 后运行 `pnpm docs:gen`。

聚合 create / dev / build / validate / publish 等子应用生命周期命令。

**何时使用**：日常开发、构建、校验与发布子应用时直接使用 uilo 命令。

- 分类：命令行
- 起始版本：0.1.2
- 仓库：[UiloOrg/cli](https://github.com/UiloOrg/cli)
- 文档：[uiloorg.github.io/cli/zh-CN/cli/cli](https://uiloorg.github.io/cli/zh-CN/cli/cli)

## 安装

```bash
pnpm add @uilo/cli
```

## 命令

### `uilo`

Uilo 子应用工具链

**用法**：`uilo [options]`

| 选项         | 类型    | 默认值  | 说明       |
| ------------ | ------- | ------- | ---------- |
| `-l, --lang` | string  | `en-US` | 输出语言   |
| `-j, --json` | boolean | —       | 结构化输出 |

### `create`

创建子应用脚手架

**用法**：`uilo create <name>`

**简称**：`c`

| 参数   | 必填 | 说明 |
| ------ | ---- | ---- |
| `name` | 必填 | —    |

### `dev`

本地调试，模拟 AppContext 注入

**用法**：`uilo dev`

**简称**：`d`

### `build`

构建 asar、resources 与原生安装包

**用法**：`uilo build`

**简称**：`b`

### `validate`

校验版本约束与 resources 清单

**用法**：`uilo validate`

**简称**：`v`

### `publish`

上传 resources 与平台元数据

**用法**：`uilo publish`

**简称**：`p`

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

## API

### 函数

#### `createUiloI18n`

```ts
createUiloI18n(argv: string[]): CliI18n
```

| 参数   | 类型       | 默认值 | 说明 |
| ------ | ---------- | ------ | ---- |
| `argv` | `string[]` | —      | —    |

**返回值**：`CliI18n`

#### `pickUiText`

```ts
pickUiText(locale: string, zh: string, en: string)
```

| 参数     | 类型     | 默认值 | 说明 |
| -------- | -------- | ------ | ---- |
| `locale` | `string` | —      | —    |
| `zh`     | `string` | —      | —    |
| `en`     | `string` | —      | —    |

**返回值**：`void`

#### `createUiloReporter`

```ts
createUiloReporter(i18n: CliI18n, json: boolean): CliReporter
```

| 参数   | 类型      | 默认值 | 说明 |
| ------ | --------- | ------ | ---- |
| `i18n` | `CliI18n` | —      | —    |
| `json` | `boolean` | —      | —    |

**返回值**：`CliReporter`
