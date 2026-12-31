# FAQ & troubleshooting

## AGENTS.md Builder

**`check` reports missing or stale rule documents**: run `uilo-agents-md build`; `check` is read-only and never writes.

**`sources` reports unmatched files**: explicit sources must match at least one `.md`; confirm `glob` / `exclude` are root-relative, files are outside skipped directories such as `node_modules`, `.git` or `dist`, and only default sources may be absent.

**inline and index conflicts**: inline matches within one source exit the index automatically; cross-source duplicates or conflicts with `always` fail; merge or remove one source.

**Body exceeds `rules.limit`**: the build note, `always` gate and all inline bodies count toward the budget, which defaults to 16384 bytes and can be changed with `rules.limit` (UTF-8 bytes). First trim inline sources or move them to indexed sources (omit `inline` or set `false`), keeping only entry points in the gate; raise `rules.limit` when the project genuinely needs more. The on-demand index does not count toward the budget, but it still enters context with the entry document. Adjust `rules.totalLimit` (default 32768) / `rules.indexLimit` (default 120) for total/index limits; enable or disable `rules.purity` for status markers. Both `build` preflight and `check --only rules` fail when exceeded. External-index non-rule sources require `desc` + `index` (the `kind` field has been removed), and their documents require `relatedRules` pointing to existing rule IDs; run `build` to refresh generated indexes (`docs/reference|runbooks|records|archive/index.md`, or `docs/reference.local|runbooks.local|records.local/index.md` for machine-local docs) and `check --only agents` to verify them. Generated index paths are automatically excluded from scanning; shared indexes should be gitignored and `*.local` directories are not committed.

**Claude Code does not read `AGENTS.md`**: Claude Code prefers `CLAUDE.md` when both exist; set `outputs` to `['AGENTS.md', 'CLAUDE.md']`.

**Monorepo sub-repositories are not updated**: each sub-repository needs its own `uilo.config.*`; run `uilo-agents-md build --workspace` and `check --workspace` at the root.

**Are old `rules.config.*` / `resident` / `skills` supported?** No; there is no legacy compatibility in this unreleased version. Only `uilo.config.*` `rules` (`always` / `outputs` / `sources`) is read and unknown fields fail validation.

## Uilo Press

**`check` reports missing `content` or English copy**: components and guides require paired `zh-CN` / `en-US`; add `content/{zh-CN,en-US}.md` or use `translate` for i18n metadata.

**Duplicate slug or invalid `sitePath`**: slugs must be unique within a site; `sitePath` must start with its route (for example `cli/...`, `packages/...`).

**Missing template variables or template outside repo**: EJS templates only access documented context and must live inside the repository root; verify `--template` / `--page-template`.

**`--dry-run` vs `--only`**: `--dry-run` validates without writing; `--only` rewrites selected entries and does not trim global sidebar/manifest/missing artifacts.

**Generated pages or READMEs missing**: run `build --readmes` (or set `docs.site.readmes: true`); never edit generated outputs, fix sources/content and regenerate.

**Need LLM endpoints**: site builds write `public/llms.txt` and `public/llms-full.txt`; customize with `docs.site.output.llms` / `llmsFull`.

See the [AGENTS.md Builder reference](/cli/cli-agents-md) and [Uilo Press reference](/cli/cli-press) for details.
