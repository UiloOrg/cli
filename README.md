# Uilo CLI Entry @uilo/cli

English | [简体中文](https://github.com/UiloOrg/cli/blob/main/README.zh-CN.md)

> Auto-generated. Edit `content/zh-CN.md` in this package, then run `pnpm docs:gen`.

Aggregates child-app lifecycle commands: create, dev, build, validate and publish.

**When to use**：Use the uilo command for day-to-day child-app development, build, validation and release.

- Category: CLI
- Since: 0.1.2
- Repository: [UiloOrg/cli](https://github.com/UiloOrg/cli)
- Documentation: [uiloorg.github.io/cli/cli/cli](https://uiloorg.github.io/cli/cli/cli)

## Install

```bash
pnpm add @uilo/cli
```

## Commands

### `uilo`

Uilo app toolchain

**Usage**: `uilo [options]`

| Options      | Type    | Default | Description       |
| ------------ | ------- | ------- | ----------------- |
| `-l, --lang` | string  | `en-US` | Output language   |
| `-j, --json` | boolean | —       | Structured output |

### `create`

Create an app scaffold

**Usage**: `uilo create <name>`

**Aliases**: `c`

| Arguments | Required | Description |
| --------- | -------- | ----------- |
| `name`    | Required | —           |

### `dev`

Run locally with AppContext injection

**Usage**: `uilo dev`

**Aliases**: `d`

### `build`

Build asar, resources and the native installer

**Usage**: `uilo build`

**Aliases**: `b`

### `validate`

Validate version constraints and the resources manifest

**Usage**: `uilo validate`

**Aliases**: `v`

### `publish`

Upload resources and platform metadata

**Usage**: `uilo publish`

**Aliases**: `p`

## Usage

```bash
pnpm exec uilo --help
```

## Includes

- `create`: child-app scaffolder.
- `dev`: local development.
- `build`: asar, resources and native installers.
- `validate`: version, manifest and resource checks.
- `publish`: release and update artifacts.
- `config` / `rules` / `docs`: engineering config, rule checks and docs generation.

## API

### Functions

#### `createUiloI18n`

```ts
createUiloI18n(argv: string[]): CliI18n
```

| Parameter | Type       | Default | Description |
| --------- | ---------- | ------- | ----------- |
| `argv`    | `string[]` | —       | —           |

**Returns**：`CliI18n`

#### `pickUiText`

```ts
pickUiText(locale: string, zh: string, en: string)
```

| Parameter | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `locale`  | `string` | —       | —           |
| `zh`      | `string` | —       | —           |
| `en`      | `string` | —       | —           |

**Returns**：`void`

#### `createUiloReporter`

```ts
createUiloReporter(i18n: CliI18n, json: boolean): CliReporter
```

| Parameter | Type      | Default | Description |
| --------- | --------- | ------- | ----------- |
| `i18n`    | `CliI18n` | —       | —           |
| `json`    | `boolean` | —       | —           |

**Returns**：`CliReporter`
