# Read levels & context

Rules grow with a project. A few conventions fit in `AGENTS.md` at first. As workflows, checklists, Skills, and domain notes accumulate, the entry document keeps growing; every task starts with material unrelated to the current goal, and the constraints that matter are easier to lose.

Moving those files into `docs/` shortens the entry but creates another gap: the agent no longer knows what exists, when to read it, or where its base directory is. Rules that were moved out often stop being found.

`uilo-agents-md` keeps three kinds of information in the entry: always-on constraints, a must-read gate, and an on-demand index with descriptions. Nothing is deleted; content moves from “loaded every time” to “findable and read when relevant.”

The three levels of `uilo-agents-md` differ not only in generation but also in when documents enter agent context and how long they survive:

| Level                       | Generated location                                         | How it enters context                                                         | Compression & retention                                                               | Best for                                                  |
| --------------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Inline (`inline`)           | Written directly into `AGENTS.md` / `CLAUDE.md` body       | Enters the system prompt / high-priority context with the entry rule document | **Highest priority**; most agents do not drop it during normal context compression    | Short always-on rules, project notes, critical red lines  |
| Required reading (`always`) | Top gate + absolute file paths                             | Agent reads files with ordinary tools, so content enters as tool results      | Subject to compression and may be summarized or trimmed in long sessions              | Workflows required before actions but not always resident |
| On demand (index)           | Grouped `id — description` index + absolute base directory | Read only after the agent judges relevance from `description`                 | Not read when unmatched; matched content enters as tool results and may be compressed | Large component, domain and reference sets                |

`uilo-agents-md` is not solving “where to fit every rule”; it solves “once rules grow, how to put only what this task needs into context while keeping the rest discoverable.”

## Choosing a level

- **Always active**: use `inline` (`inline: true` or selector array). Inline documents emit bodies directly and stay out of the index.
- **Must read proactively but long**: use `always`; the gate only lists absolute paths and the agent opens them with file tools.
- **Large and task-filtered**: keep indexed and write a clear `description` for each document.

## Body budget: `rules.limit`

The entry body budget covers the build note, required-reading gate, and all inline bodies. It defaults to **16384 bytes**; the on-demand index is excluded. The budget guards against body growth and can be adjusted per project; `rules.totalLimit` (default 32KB) bounds total generated size, `rules.indexLimit` (default 120) bounds rule index entries, and `rules.purity` optionally rejects status/record markers in rules:

The on-demand index does not count toward the budget, but it still enters context with `AGENTS.md` / `CLAUDE.md`. Control the number of index entries and `description` length separately; do not treat `rules.limit` as a total context cap for the entry document.

```ts
rules: defineRulesConfig({
  // Optional: UTF-8 bytes, defaults to 16384
  limit: 24 * 1024,
  always: ['core/document-system'],
});
```

- `limit` is a positive integer in bytes; it defaults to `16384` when omitted.
- `build` preflight and `check --only rules` fail when exceeded and report per-inline-source byte sizes.
- First move large content into indexed sources (omit `inline` or set `false`) and keep only entry points in the gate; raise `rules.limit` when the project genuinely needs more.

## On-demand reading boundaries and vector search

On-demand reading is progressive disclosure through a discoverable entry and agent-driven reads, not automatic semantic retrieval. It depends on clear `description` values, stable base directories and the agent following the entry instructions. Matching content still consumes context, no rule is guaranteed to be read, and it cannot replace always-on red lines.

`uilo-agents-md` does not build a vector store or retrieve chunks by similarity. It writes “what exists, which base directory each group reads from, and what each document is for” into a static, reviewable entry that the agent uses to open complete files. Reading whole documents preserves ordering, hierarchy and surrounding constraints.

| Dimension      | `uilo-agents-md` on-demand index                                                                                 | Vector search                                                                            |
| -------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| How it works   | Entry lists groups, base directories and `id — description`; the agent opens whole files after judging relevance | Chunks documents, embeds them and returns top-k by similarity                            |
| Read unit      | Complete document, preserving hierarchy and context                                                              | Chunks that may split related rules                                                      |
| Predictability | High; directly reviewable and versioned with the repository                                                      | Depends on chunking, model and thresholds                                                |
| Runtime needs  | No extra service                                                                                                 | Embeddings, vector store and index synchronization                                       |
| Best for       | Curated rules, workflows and Skills with exact requirements                                                      | Large unstructured corpora and fuzzy semantic queries                                    |
| Limits         | Depends on clear `description` values and agents following the entry; the index itself uses context              | Does not guarantee recall of critical constraints; not a replacement for mandatory gates |

For repository rules and workflows with a manageable size and exact requirements, this deterministic index is more predictable and needs no extra service. Vector search is better suited to large, unstructured collections that cannot be enumerated and queries with fuzzy intent; it does not guarantee that critical red lines are recalled, so it should not replace `inline` or `always` gates. Both can coexist: `uilo-agents-md` organizes the rule entry, and a separate tool handles retrieval over large corpora.

## Sources and conflicts

- `sources` accepts `{ name, desc?, glob, exclude?, inline?, custom?, optional?, index?, relatedRules? }`; declaring `index` marks an external-index non-rule source (`kind` has been removed) and Skills are not special-cased.
- Non-rule sources require `desc` and a separate `.md` `index`, reject `inline` / `custom`, and their documents require `relatedRules` pointing to existing rule IDs; related pointers appear under matching rule index entries and generated indexes are read on demand.
- Non-rule documents distinguish shared and machine-local scope: `docs/reference|runbooks|records|archive` are committed with generated `docs/reference|runbooks|records|archive/index.md`; machine-specific content goes under `docs/reference.local|runbooks.local|records.local` and is not committed. Generated index paths are automatically excluded from scanning and should not be hand-written; shared indexes should be gitignored.
- Document IDs are the wildcard-matched path segments of `glob` (without `.md`); each group declares its absolute base directory once.
- Inline matches within one source exit the index automatically; cross-source duplicates or conflicts with `always` fail.
- Explicit `sources` fully replaces defaults; omitting it uses built-in defaults.

## Example: Skill as its own group

```ts
{
  name: 'Project Skill',
  desc: 'After matching by description, read `<id>/SKILL.md` and its resources under the base directory; skip when unmatched.',
  glob: 'skills/*/SKILL.md',
}
```

See the [`uilo-agents-md` reference](/cli/cli-agents-md) for all fields, defaults and APIs.

## Further reading

- [Anthropic — Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- [Chroma — Context Rot](https://research.trychroma.com/context-rot)
- [AGENTS.md — README for agents](https://agents.md/)
