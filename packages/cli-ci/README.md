# CI Orchestrator @uilo/cli-ci

English | [简体中文](https://github.com/UiloOrg/cli-ci/blob/main/README.zh-CN.md)

> Auto-generated. Edit `content/zh-CN.md` in this package, then run `pnpm docs:gen`.

Runs existing check scripts of a repository in a fixed order and skips missing ones.

**When to use**：Use locally or in CI to run format, lint, type, test and docs checks consistently.

- Category: CLI
- Since: 0.1.0
- Repository: [UiloOrg/cli-ci](https://github.com/UiloOrg/cli-ci)
- Documentation: [uiloorg.github.io/cli/cli/cli-ci](https://uiloorg.github.io/cli/cli/cli-ci)

## Install

```bash
pnpm add @uilo/cli-ci
```

## Commands

### `uilo-ci`

Uilo repository CI orchestration CLI

**Usage**: `uilo-ci [options]`

| Options      | Type    | Default | Description           |
| ------------ | ------- | ------- | --------------------- |
| `-r, --root` | string  | —       | Repository root       |
| `-l, --lang` | string  | —       | Output language       |
| `-j, --json` | boolean | —       | Output result as JSON |

## Usage

Run from a repository root or a specific package directory:

```bash
pnpm run ci
uilo-ci --root ./packages/demo
```
