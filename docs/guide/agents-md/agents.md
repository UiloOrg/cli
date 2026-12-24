# Agents & CI

## Outputs and agent compatibility

`outputs` defaults to `AGENTS.md`; to support multiple agents, configure:

```ts
export default defineUiloConfig({
  rules: {
    always: [],
    outputs: ['AGENTS.md', 'CLAUDE.md'],
  },
});
```

| Output      | Typical consumers                                     | Notes                                                                                                                                                         |
| ----------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AGENTS.md` | Codex, Kilo Code, Cursor and other `AGENTS.md` agents | Default output and common entry                                                                                                                               |
| `CLAUDE.md` | Claude Code                                           | Claude Code also reads `AGENTS.md` but prefers `CLAUDE.md` when both exist in the same directory. Generate both in one `outputs` array to keep them identical |

Never hand-edit one and generate the other. Paths in the gate and index are absolute; prefer committing config and rule sources and running `build` on the target machine.

## Mainstream agent entry points

| Agent                                   | Rules entry                                                       | Native skills directory (optional)                           |
| --------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------ |
| Kilo Code                               | `AGENTS.md`                                                       | `.kilo/skills/<name>/SKILL.md`; also loads `.agents/skills/` |
| Claude Code                             | `CLAUDE.md` (falls back to `AGENTS.md` when no `CLAUDE.md`)       | `.claude/skills/<name>/SKILL.md`                             |
| Agents reading `AGENTS.md` (e.g. Codex) | `AGENTS.md`                                                       | Mount into the agent's project skills directory              |
| Other tools                             | Point project instructions to generated `AGENTS.md` / `CLAUDE.md` | Mount per tool config                                        |

`uilo-agents-md` builds standard entry documents and does not sync rules into tool-private directories; compose with rulesync / Ruler for native distribution.

## CI and monorepo

```bash
# Read-only CI check (aggregates rules, component structure and more)
pnpm exec uilo-agents-md check

# Selected facets with machine-readable JSON
pnpm exec uilo-agents-md check --only rules,agents --json

# Monorepo nested rule repositories
pnpm exec uilo-agents-md check --only agents --workspace --json

# Local build (do not replace check with build in CI)
pnpm exec uilo-agents-md build
pnpm exec uilo-agents-md build --workspace
```

- Each sub-repository needs its own `uilo.config.*`; run `--workspace` at the root.
- Run `build` after editing rule sources; `check` reports stale generated documents.
- See the [`uilo-agents-md` reference](/cli/cli-agents-md) and [FAQ](/guide/faq).
