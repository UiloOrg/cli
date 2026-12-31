# 读取层级与上下文

规则会随着项目一起增长。起初，几条约定直接写进 `AGENTS.md` 就够了；随着工作流、检查清单、Skill 和领域说明不断积累，入口文档会越来越长，每次任务都要先读大量与当前目标无关的内容，真正需要遵守的约束反而容易被稀释。

把这些文档移到 `docs/` 能缩短入口，却会带来新的断层：Agent 不知道有哪些文档、什么任务下该读，以及基准目录在哪里。规则被下沉后，往往也就不再被读到。

`uilo-agents-md` 在入口中保留三类信息：必须常驻的短约束、操作前必须读取的门禁，以及带 `description` 的按需索引。规则没有被删除，只是从“每次全部加载”变成“需要时能够找到并读取”。

`uilo-agents-md` 的三级读取不仅决定生成方式，也决定文档进入 agent 上下文的时机与存活时间：

| 层级             | 生成位置                                   | 进入上下文的方式                                           | 压缩与保留                                            | 适用内容                                     |
| ---------------- | ------------------------------------------ | ---------------------------------------------------------- | ----------------------------------------------------- | -------------------------------------------- |
| 内联（`inline`） | 直接写入 `AGENTS.md` / `CLAUDE.md` 正文    | 随入口规则文档进入系统提示/高优先级上下文                  | **优先级最高**；多数 agent 中不会被普通上下文压缩裁剪 | 必须始终生效的短规则、项目说明、关键红线     |
| 必读（`always`） | 顶部必读门禁 + 绝对文件路径                | agent 按门禁用普通文件读取工具读取，作为工具结果进入上下文 | 会参与上下文压缩，长会话中可能被摘要或裁剪            | 操作前必读、但不必常驻上下文的文档体系与流程 |
| 按需（索引）     | 分组索引 `id — description` + 绝对基准目录 | agent 根据 `description` 判断相关后才读取                  | 未命中不读；命中后同样可能被压缩                      | 大量组件、领域规则与参考资料                 |

`uilo-agents-md` 解决的不是“规则写不下”，而是“规则变多后，如何只把此刻需要的内容放进上下文，同时让其余规则保持可发现”。

## 怎么选

- **必须常驻**：放 `inline`（`inline: true` 或选择器数组）。内联文档直接输出正文，不进索引。
- **需要主动阅读但内容较长**：放 `always`。门禁只列绝对路径，agent 用文件读取工具打开。
- **数量大、按任务筛选**：保持索引，给每条文档写清 `description`。

## 正文预算：`rules.limit`

入口正文预算包括生成说明、必读门禁与所有 inline 正文，默认 **16384 字节**；按需索引不计入。预算用于防止正文型膨胀，可在 `rules` 配置中按项目规模调整；`rules.totalLimit`（默认 32KB）限制生成总大小，`rules.indexLimit`（默认 120）限制规则索引条目，`rules.purity` 可选拒绝规则文档中的状态/记录标记：

按需索引虽然不计入预算，但仍会随 `AGENTS.md` / `CLAUDE.md` 进入上下文并占用上下文，因此索引条目数量与 `description` 长度仍需控制；不要把 `rules.limit` 当作整个入口文档的总上下文上限。

```ts
rules: defineRulesConfig({
  // 可选：UTF-8 字节，默认 16384
  limit: 24 * 1024,
  always: ['core/document-system'],
});
```

- `limit` 为正整数（字节）；省略时使用 `16384`。
- `build` 预检与 `check --only rules` 超限时失败，并按 inline 源提示体积明细。
- 超限时优先把大块内容改为索引源（`inline` 省略或 `false`），只在必读门禁保留入口文件；确有需要再调高 `rules.limit`。

## 按需读取的边界与向量检索

按需读取是“入口可发现 + Agent 主动读取”的渐进式披露，不是自动语义检索。它依赖清晰的 `description`、稳定的基准目录与 Agent 遵循入口说明；命中后仍会占用上下文，也不保证每条规则都会被读取，不能替代必须常驻的红线。

`uilo-agents-md` 不建立向量库，也不做分块相似度召回；它把“有哪些文档、每组从哪里读取、各自适合什么任务”写入可审阅的静态入口，由 Agent 在任务中按需打开完整文件。完整读取能保留规则之间的顺序、层级和相邻约束。

| 维度     | `uilo-agents-md` 按需索引                                                | 向量检索                                     |
| -------- | ------------------------------------------------------------------------ | -------------------------------------------- |
| 工作方式 | 入口列出分组、基准目录与 `id — description`，由 Agent 判断后读取完整文件 | 文档切块、生成 embedding，按相似度返回 top-k |
| 读取单元 | 完整文档，保留层级与上下文                                               | 片段，可能切断规则语义                       |
| 可预测性 | 高，可直接审阅，随仓库版本管理                                           | 受切块、模型与阈值影响                       |
| 运行条件 | 无额外服务                                                               | 需要 embedding、向量库及索引同步             |
| 适合     | 数量可控、要求精确、需版本审阅的规则、流程与 Skill                       | 海量、模糊语义查询与非结构化资料             |
| 局限     | 依赖清晰 `description` 与 Agent 遵循入口说明；索引本身也占上下文         | 不保证命中关键约束，不适合替代强制门禁       |

对于仓库里数量可控、要求精确、需要随版本审阅的规则与流程，这种确定性索引更可预测，也不需要额外服务。向量检索更适合无法提前枚举、语义问题模糊的海量非结构化资料；它不保证命中关键红线，因此不应替代 `inline` 与 `always` 门禁。两者可以并存：规则入口由 `uilo-agents-md` 组织，大语料检索交给独立工具。

## 文档源与冲突规则

- `sources` 支持 `{ name, desc?, glob, exclude?, inline?, custom?, optional?, index?, relatedRules? }`；声明 `index` 即外置索引非规则源（`kind` 已移除），不按 Skill 类型特判。
- 非规则源必须有 `desc` 与独立 `.md` `index`，不支持 `inline` / `custom`；其文档必须用 `relatedRules` 指向已存在规则 ID，关联指针挂在规则索引条目下，独立索引按需读取。
- 非规则文档区分共享与本机：`docs/reference|runbooks|records|archive` 提交入库，生成对应 `docs/reference|runbooks|records|archive/index.md`；设备/环境专属内容放 `docs/reference.local|runbooks.local|records.local`，不提交；生成索引路径自动排除出扫描，不得手写，共享索引应加入忽略列表。
- 文档 ID = `glob` 通配符匹配到的路径段（去 `.md`）；每组只声明一次绝对基准目录。
- 同一 source 内 inline 命中后自动退出索引；跨 source 重复命中或与 `always` 冲突会报错。
- 显式 `sources` 完整替换默认源；缺省时使用内置默认源。

## 示例：Skill 单独成组

```ts
{
  name: '项目 Skill',
  desc: '按 description 判断任务相关后读取基准目录下 `<id>/SKILL.md` 及其目录内资源；未命中不必读取。',
  glob: 'skills/*/SKILL.md',
}
```

完整字段、默认源和 API 见 [`uilo-agents-md` 参考](/zh-CN/cli/cli-agents-md)。

## 延伸阅读

- [Anthropic — Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- [Chroma — Context Rot](https://research.trychroma.com/context-rot)
- [AGENTS.md — README for agents](https://agents.md/)
