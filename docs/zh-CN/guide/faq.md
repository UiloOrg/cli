# FAQ 与排障

## AGENTS.md Builder

**`check` 报规则文档缺失或不一致**：执行 `uilo-agents-md build` 重新生成；`check` 只读，不会替你写盘。

**`sources` 报未匹配文件**：显式源必须至少匹配一个 `.md` 文件；确认 `glob` / `exclude` 是仓库根相对路径，文件不在 `node_modules`、`.git`、`dist` 等跳过目录，且只有默认源允许缺失。

**inline 与索引冲突**：同一 source 内 inline 命中后自动退出索引；跨 source 重复命中或与 `always` 冲突会报错，合并或移除其中一个源。

**正文超过 `rules.limit`**：生成说明、`always` 门禁与 inline 正文计入预算，默认 16384 字节，可通过 `rules.limit` 调整（UTF-8 字节）；先精简 inline 源或改为索引源（`inline` 省略或 `false`），只在门禁保留入口文件，确有需要再调高 `rules.limit`。按需索引不计入预算，但仍随入口进入上下文；总大小/索引条目超限调整 `rules.totalLimit`（默认 32768）/ `rules.indexLimit`（默认 120），状态词校验由 `rules.purity` 控制；`build` 预检与 `check --only rules` 超限都会失败。外置索引非规则源需 `desc` + 独立 `index`（`kind` 字段已移除），其文档需 `relatedRules` 指向已存在规则 ID；修改后运行 `build` 并让 `check --only agents` 校验生成索引（共享为 `docs/reference|runbooks|records|archive/index.md`，本机为 `docs/reference.local|runbooks.local|records.local/index.md`）；生成索引路径自动排除出扫描，共享索引应加入忽略列表，`*.local` 目录不提交。

**Claude Code 没读 `AGENTS.md`**：同目录存在 `CLAUDE.md` 时 Claude Code 优先读取 `CLAUDE.md`；把 `outputs` 设为 `['AGENTS.md', 'CLAUDE.md']`。

**monorepo 子仓没有更新**：子仓需要各自的 `uilo.config.*`；在根仓运行 `uilo-agents-md build --workspace` 与 `check --workspace`。

**还支持旧 `rules.config.*` / `resident` / `skills` 吗？** 不支持，当前未发布旧版兼容；只读取 `uilo.config.*` 的 `rules` 段（`always` / `outputs` / `sources`），未知字段校验失败。

## Uilo Press

**`check` 报缺少 `content` / 英文内容**：组件与指南要求 `zh-CN` / `en-US` 成对；补齐 `content/{zh-CN,en-US}.md`，或用 `translate` 补 i18n 元数据。

**slug 重复或 `sitePath` 报错**：`slug` 在站点内必须唯一；`sitePath` 必须以对应 route 开头（如 `cli/...`、`packages/...`）。

**模板变量缺失或模板越界**：EJS 模板只能访问文档化上下文，且必须位于仓库根内；检查 `--template` / `--page-template` 路径。

**`--dry-run` 与 `--only`**：`--dry-run` 只读校验不写盘；`--only` 只重写选中条目，不裁剪全局 sidebar / manifest / missing 产物。

**生成的页面或 README 缺失**：先运行 `build --readmes`（或配置 `docs.site.readmes: true`）；不要手改生成物，修复源配置/正文后重新生成。

**需要 LLM 文档入口**：站点构建写出 `public/llms.txt` 与 `public/llms-full.txt`，可用 `docs.site.output.llms` / `llmsFull` 自定义路径。

更多说明见 [AGENTS.md Builder 参考](/zh-CN/cli/cli-agents-md) 与 [Uilo Press 参考](/zh-CN/cli/cli-press)。
