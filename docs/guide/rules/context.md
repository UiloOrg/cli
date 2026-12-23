# Read levels & context

The three levels of `uilo-rules` differ not only in generation but also in when documents enter agent context and how long they survive.

| Level                       | Generated location                                         | How it enters context                                                         | Compression & retention                                                               | Best for                                                  |
| --------------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Inline (`inline`)           | Written directly into `AGENTS.md` / `CLAUDE.md` body       | Enters the system prompt / high-priority context with the entry rule document | **Highest priority**; most agents do not drop it during normal context compression    | Short always-on rules, project notes, critical red lines  |
| Required reading (`always`) | Top gate + absolute file paths                             | Agent reads files with ordinary tools, so content enters as tool results      | Subject to compression and may be summarized or trimmed in long sessions              | Workflows required before actions but not always resident |
| On demand (index)           | Grouped `id — description` index + absolute base directory | Read only after the agent judges relevance from `description`                 | Not read when unmatched; matched content enters as tool results and may be compressed | Large component, domain and reference sets                |

## Choosing a level

- **Always active**: use `inline` (`inline: true` or selector array). Inline documents emit bodies directly and stay out of the index.
- **Must read proactively but long**: use `always`; the gate only lists absolute paths and the agent opens them with file tools.
- **Large and task-filtered**: keep indexed and write a clear `description` for each document.
- The body budget (build note + `always` gate + all inline bodies) is **16384 bytes**; the on-demand index is excluded. Move large content to indexed sources when exceeded.

## Sources and conflicts

- `sources` accepts `{ name, desc?, glob, exclude?, inline?, optional? }` and does not distinguish rules, Skills or other Markdown.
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

See the [`uilo-rules` reference](/cli/cli-rules) for all fields, defaults and APIs.
