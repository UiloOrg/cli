export interface HomeLink {
  label: string;
  link: string;
}

export interface HomeOutput {
  name: string;
  note: string;
}

export interface HomeStep {
  index: string;
  title: string;
  body: string;
  code: string;
}

export interface HomeContextLevel {
  index: string;
  label: string;
  title: string;
  retention: string;
  body: string;
  bestFor: string;
}

export interface HomeToolContext {
  eyebrow: string;
  title: string;
  body: string;
  link: HomeLink;
  levels: HomeContextLevel[];
}

export interface HomeToolFlow {
  title: string;
  body: string;
  inputsLabel: string;
  inputs: string[];
  command: string;
  outputsLabel: string;
  outputs: HomeOutput[];
}

export interface HomeToolQuickStart {
  eyebrow: string;
  title: string;
  body: string;
  steps: HomeStep[];
  link: HomeLink;
}

export interface HomeToolDemo {
  eyebrow: string;
  title: string;
  body: string;
  meta: string;
  link: HomeLink;
}

export interface HomeTool {
  key: 'rules' | 'docs';
  index: string;
  name: string;
  eyebrow: string;
  title: string;
  body: string;
  features: HomeFeature[];
  actions: HomeLink[];
  install: {
    label: string;
    note: string;
    code: string;
    copyLabel: string;
    copiedLabel: string;
  };
  flow: HomeToolFlow;
  context?: HomeToolContext;
  demo: HomeToolDemo;
  quick: HomeToolQuickStart;
}

export interface HomePackage {
  tag: string;
  name: string;
  body: string;
  link: HomeLink;
}

export interface HomeFeature {
  title: string;
  body: string;
}

export interface HomeIntroLink {
  index: string;
  label: string;
  body: string;
  command: string;
  link: string;
}

export interface HomeCopy {
  intro: {
    eyebrow: string;
    badge: string;
    title: string;
    body: string;
    primary: HomeLink;
    secondary: HomeLink;
    guide: HomeLink;
    github: HomeLink;
    directoryLabel: string;
    directoryBody: string;
    facts: string[];
    links: HomeIntroLink[];
  };
  tools: HomeTool[];
  packages: {
    eyebrow: string;
    title: string;
    body: string;
    allLink: HomeLink;
    items: HomePackage[];
  };
  cta: {
    title: string;
    body: string;
    guide: HomeLink;
    github: HomeLink;
  };
}

const rulesPackage = '@uilo/cli-agents-md';
const docsPackage = '@uilo/cli-press';
const rulesGuide = '/guide/agents-md/';
const docsGuide = '/guide/press/';
const guideHome = '/guide/';
const githubRepo = 'https://github.com/UiloOrg/cli';
const rulesInstall = 'pnpm add -D @uilo/cli-agents-md @uilo/config';
const docsInstall = 'pnpm add -D @uilo/cli-press';
const introFacts = ['AGENTS.md / CLAUDE.md', 'README / API / VitePress', '中文 / English'];
const rulesAnchor = '#tool-rules';
const docsAnchor = '#tool-docs';
const rulesBuildCommand = 'uilo-agents-md build';

export const homeCopy: Record<'zh' | 'en', HomeCopy> = {
  zh: {
    intro: {
      eyebrow: 'UILO CLI',
      badge: '工具',
      title: '命令行工具，\n把项目知识变成可构建的产物。',
      body: '面向仓库规则与项目文档的命令行工具说明。先从 uilo-agents-md 了解规则构建，再进入 uilo-press 查看文档生成。',
      primary: { label: '从 AGENTS.md Builder 开始', link: rulesAnchor },
      secondary: { label: '查看 Uilo Press', link: docsAnchor },
      guide: { label: '浏览全部指南', link: guideHome },
      github: { label: 'GitHub', link: githubRepo },
      facts: [...introFacts],
      directoryLabel: '工具目录',
      directoryBody: '按顺序查看功能与常用命令。',
      links: [
        {
          index: '01',
          label: 'uilo-agents-md',
          body: 'AGENTS.md Builder',
          command: rulesBuildCommand,
          link: rulesAnchor,
        },
        {
          index: '02',
          label: 'uilo-press',
          body: 'Uilo Press',
          command: 'uilo-press readme',
          link: docsAnchor,
        },
      ],
    },
    tools: [
      {
        key: 'rules',
        index: '01',
        name: rulesPackage,
        eyebrow: 'AGENTS.md Builder',
        title: '把仓库 Markdown 变成 Agent 可遵循的规则。',
        body: '规则越积越多时，全部塞进 AGENTS.md 会占用上下文、稀释重点；直接移到 docs/ 又会让 Agent 找不到。uilo-agents-md 把必须常驻的约束留在正文，操作前必读的规则放入门禁，其余长文保留为带说明的按需索引。',
        features: [
          {
            title: '统一文档源',
            body: '规则、项目说明与 Skill 共用一套配置模型。',
          },
          {
            title: '入口保持精炼',
            body: '常驻约束、必读门禁与按需索引分层；正文预算可由 rules.limit 调整，默认 16KB。',
          },
          {
            title: '下沉后仍可发现',
            body: '按需索引保留分组、基准目录与 description，长文只在任务命中时读取。',
          },
          {
            title: '仓库与 CI',
            body: '支持嵌套仓库构建与只读校验。',
          },
        ],
        actions: [
          { label: '打开 AGENTS.md Builder 指南', link: rulesGuide },
          { label: '查看命令参考', link: '/cli/cli-agents-md' },
        ],
        install: {
          label: '安装 AGENTS.md Builder',
          note: '在项目根目录执行，写入开发依赖。',
          code: rulesInstall,
          copyLabel: '复制安装命令',
          copiedLabel: '已复制',
        },
        flow: {
          title: '从文档源到规则入口',
          body: '一份文档源配置决定哪些内容进入正文、必读门禁与按需索引。',
          inputsLabel: '文档源',
          inputs: ['AGENTS.project.md', 'docs/agents/**/*.md', 'skills/*/SKILL.md'],
          command: rulesBuildCommand,
          outputsLabel: '生成产物',
          outputs: [
            { name: 'AGENTS.md', note: 'inline + 必读门禁 + 按需索引' },
            { name: 'CLAUDE.md', note: '与 AGENTS.md 同源生成' },
          ],
        },
        context: {
          eyebrow: '上下文层级',
          title: '不是所有规则都应该塞进系统提示。',
          body: '把低频规则移到文档目录只能缩短入口；如果入口不再说明有哪些文档、何时该读，Agent 仍然不会主动去找。uilo-agents-md 在入口保留分组索引、基准目录与 description，让大块内容离开常驻上下文，但仍可被发现。',
          link: { label: '理解读取层级', link: '/guide/agents-md/context' },
          levels: [
            {
              index: 'L1',
              label: 'INLINE',
              title: '直接进入入口文档',
              retention: '最高优先级 · 普通上下文压缩不会移除',
              body: '短规则、项目说明与关键红线直接写入 AGENTS.md / CLAUDE.md 正文。',
              bestFor: '适合：不可协商的红线与简短项目背景。',
            },
            {
              index: 'L2',
              label: 'ALWAYS',
              title: '行动前必须读取',
              retention: '由工具读取 · 可能被总结或裁剪',
              body: '必读门禁列出绝对路径，要求 Agent 在行动前用文件工具完整读取。',
              bestFor: '适合：较长的检查清单与必须先读的流程。',
            },
            {
              index: 'L3',
              label: 'ON DEMAND',
              title: '按需索引，命中才读',
              retention: '未命中不加载 · 按 description 判断',
              body: '每份文档以 id + description 出现在基准目录下，Agent 判断相关后才打开。',
              bestFor: '适合：大型规则集、Skill 与领域参考资料。',
            },
          ],
        },
        demo: {
          eyebrow: 'AGENTS.md Builder 演示',
          title: '从 Markdown 文档源，到 Agent 真正遵循的规则。',
          body: '先用说明动画看清规则膨胀、三层读取与 rules.limit 正文预算，再进入隔离的 VS Code / Kilo Code 真实会话，观察 Agent 按必读门禁与按需索引检查 0.3.0 发布条件。',
          meta: '1 分 55 秒 · 说明动画 + 真实 Kilo Code 会话 · 中文解说',
          link: { label: '打开 AGENTS.md Builder 指南', link: rulesGuide },
        },
        quick: {
          eyebrow: 'AGENTS.md Builder 快速开始',
          title: '安装、构建并校验规则文档。',
          body: '按三步在本地或 CI 中使用 uilo-agents-md。',
          link: { label: '查看完整 AGENTS.md Builder 指南', link: rulesGuide },
          steps: [
            {
              index: '01',
              title: '安装规则工具',
              body: '加入规则构建器及其配置辅助包。',
              code: rulesInstall,
            },
            {
              index: '02',
              title: '构建规则文档',
              body: '从规则文档源生成 AGENTS.md 与 CLAUDE.md。',
              code: 'pnpm exec uilo-agents-md build',
            },
            {
              index: '03',
              title: '只读校验',
              body: '在本地或 CI 运行规则检查。',
              code: 'pnpm exec uilo-agents-md check --only agents --json',
            },
          ],
        },
      },
      {
        key: 'docs',
        index: '02',
        name: docsPackage,
        eyebrow: 'Uilo Press',
        title: '把源码、配置与内容生成完整文档。',
        body: 'uilo-press 读取包配置、TypeScript 导出、CLI 定义与双语内容，生成 README、API 参考、VitePress 页面与 LLM 文档索引，并报告缺失翻译、模板错误和失效链接。',
        features: [
          {
            title: '多源输入',
            body: '读取包配置、TSDoc、Commander 定义与内容源。',
          },
          {
            title: '同源产出',
            body: 'README、API 表格与 VitePress 页面共用一套来源。',
          },
          {
            title: '提前报错',
            body: '暴露缺失翻译、模板错误与失效链接。',
          },
          {
            title: 'Agent 索引',
            body: '站点构建自动产出 llms.txt 与 llms-full.txt。',
          },
        ],
        actions: [
          { label: '打开 Uilo Press 指南', link: docsGuide },
          { label: '查看命令参考', link: '/cli/cli-press' },
        ],
        install: {
          label: '安装 Uilo Press',
          note: '在项目根目录执行，写入开发依赖。',
          code: docsInstall,
          copyLabel: '复制安装命令',
          copiedLabel: '已复制',
        },
        flow: {
          title: '从项目输入到文档产物',
          body: '配置、类型声明与内容源共同生成一致的 README、API 表格与站点页面。',
          inputsLabel: '项目输入',
          inputs: ['uilo.config.*', 'TSDoc + Commander', 'content/*.md'],
          command: 'uilo-press build --readmes',
          outputsLabel: '生成产物',
          outputs: [
            { name: 'README + API', note: '由类型与内容源生成' },
            { name: 'VitePress 页面', note: '导航与搜索就绪' },
            { name: 'llms.txt', note: '面向 Agent 的文档索引' },
          ],
        },
        demo: {
          eyebrow: 'Uilo Press 演示',
          title: '从源码与内容源生成双语 README。',
          body: '读取配置、TSDoc 与双语内容源，生成 README、API 参考、VitePress 页面与 llms.txt，再用只读校验确认产物与来源一致。',
          meta: '53 秒 · 中文解说 · 产品功能演示',
          link: { label: '打开 Uilo Press 指南', link: docsGuide },
        },
        quick: {
          eyebrow: 'Uilo Press 快速开始',
          title: '安装、生成并校验包文档。',
          body: '按三步在本地或 CI 中使用 uilo-press。',
          link: { label: '查看完整 Uilo Press 指南', link: docsGuide },
          steps: [
            {
              index: '01',
              title: '安装文档工具',
              body: '加入 Uilo Press。',
              code: docsInstall,
            },
            {
              index: '02',
              title: '生成 README',
              body: '从当前包源码与内容源生成 README。',
              code: 'pnpm exec uilo-press readme',
            },
            {
              index: '03',
              title: '只读校验',
              body: '在本地或 CI 运行文档检查。',
              code: 'pnpm exec uilo-press check --standalone --readmes',
            },
          ],
        },
      },
    ],
    packages: {
      eyebrow: '相关工程包',
      title: '与命令行工具配套的工程包。',
      body: '按项目需要接入工程配置、文档站主题、站点插件与命令行多语言。',
      allLink: { label: '浏览工具库', link: '/packages/' },
      items: [
        {
          tag: '工程配置',
          name: '@uilo/config',
          body: '构建、测试、lint、规则域与 composeConfig 的统一入口。',
          link: { label: '工程配置', link: '/packages/config' },
        },
        {
          tag: '文档站主题',
          name: '@uilo/docs-theme',
          body: '共享 VitePress 主题、表格组件与 Markdown 插件。',
          link: { label: '文档站主题', link: '/packages/docs-theme' },
        },
        {
          tag: '文档站插件',
          name: '@uilo/cli-docs-plugins',
          body: '官方 changelog、测试报告与演练场元数据插件。',
          link: { label: '文档站插件', link: '/packages/cli-docs-plugins' },
        },
        {
          tag: 'CLI 多语言',
          name: '@uilo/cli-i18n',
          body: '命令行语言检测、--lang 与本地语言包适配。',
          link: { label: 'CLI 多语言适配', link: '/packages/cli-i18n' },
        },
      ],
    },
    cta: {
      title: '在指南中找到完整用法。',
      body: '查看每个命令的配置项、示例与校验流程，或直接阅读仓库源码。',
      guide: { label: '浏览全部指南', link: guideHome },
      github: { label: '在 GitHub 查看', link: githubRepo },
    },
  },
  en: {
    intro: {
      eyebrow: 'UILO CLI',
      badge: 'Tools',
      title: 'Command-line tools that turn\nproject knowledge into build artifacts.',
      body: 'Documentation for repository rules and project docs. Start with uilo-agents-md to build agent guidance, then continue to uilo-press for generated documentation.',
      primary: { label: 'Start with AGENTS.md Builder', link: rulesAnchor },
      secondary: { label: 'View Uilo Press', link: docsAnchor },
      guide: { label: 'Browse all guides', link: guideHome },
      github: { label: 'GitHub', link: githubRepo },
      facts: [...introFacts],
      directoryLabel: 'Tools',
      directoryBody: 'Read each tool and its common command in order.',
      links: [
        {
          index: '01',
          label: 'uilo-agents-md',
          body: 'AGENTS.md Builder',
          command: rulesBuildCommand,
          link: rulesAnchor,
        },
        {
          index: '02',
          label: 'uilo-press',
          body: 'Uilo Press',
          command: 'uilo-press readme',
          link: docsAnchor,
        },
      ],
    },
    tools: [
      {
        key: 'rules',
        index: '01',
        name: rulesPackage,
        eyebrow: 'AGENTS.md Builder',
        title: 'Turn repository Markdown into rules agents can follow.',
        body: 'When rules accumulate, putting everything in AGENTS.md consumes context and buries the constraints that matter. Moving long docs into docs/ alone leaves the agent without a map. uilo-agents-md keeps always-on constraints in the body, gates must-read rules, and leaves the rest in a concise on-demand index with descriptions.',
        features: [
          {
            title: 'Unified sources',
            body: 'Rules, project notes, and Skills share one config model.',
          },
          {
            title: 'Entry stays compact',
            body: 'Organize always-on constraints, must-read gates, and on-demand docs; tune the body budget with rules.limit (default 16KB).',
          },
          {
            title: 'Still discoverable after moving',
            body: 'Keep groups, base directories, and descriptions in the index; open long docs only when a task matches.',
          },
          {
            title: 'Repositories and CI',
            body: 'Support nested repositories and read-only verification.',
          },
        ],
        actions: [
          { label: 'Open AGENTS.md Builder guide', link: rulesGuide },
          { label: 'View CLI reference', link: '/cli/cli-agents-md' },
        ],
        install: {
          label: 'Install AGENTS.md Builder',
          note: 'Run at the project root to add it as a dev dependency.',
          code: rulesInstall,
          copyLabel: 'Copy install command',
          copiedLabel: 'Copied',
        },
        flow: {
          title: 'From document sources to rule entry points',
          body: 'One document-source setup decides what goes inline, into the required-reading gate, or into the on-demand index.',
          inputsLabel: 'Document sources',
          inputs: ['AGENTS.project.md', 'docs/agents/**/*.md', 'skills/*/SKILL.md'],
          command: rulesBuildCommand,
          outputsLabel: 'Generated artifacts',
          outputs: [
            { name: 'AGENTS.md', note: 'inline + required gate + grouped index' },
            { name: 'CLAUDE.md', note: 'generated from the same sources' },
          ],
        },
        context: {
          eyebrow: 'Context levels',
          title: 'Not every rule belongs in the system prompt.',
          body: 'Moving low-frequency rules into docs shortens the entry, but if the entry no longer says what exists and when to read it, agents still will not look. uilo-agents-md keeps a grouped index, base directories, and descriptions in the entry, so large documents leave the prompt without losing discoverability.',
          link: { label: 'Understand read levels', link: '/guide/agents-md/context' },
          levels: [
            {
              index: 'L1',
              label: 'INLINE',
              title: 'Always in the entry document',
              retention: 'Highest priority · not dropped by normal context compression',
              body: 'Short rules, project notes, and critical red lines are written straight into AGENTS.md / CLAUDE.md.',
              bestFor: 'Best for: non-negotiables and short project context.',
            },
            {
              index: 'L2',
              label: 'ALWAYS',
              title: 'Required reading before action',
              retention: 'Read through file tools · may be summarized or trimmed',
              body: 'The gate lists absolute paths and tells the agent to read each document in full before acting.',
              bestFor: 'Best for: long checklists and workflows that must be seen first.',
            },
            {
              index: 'L3',
              label: 'ON DEMAND',
              title: 'Indexed until relevant',
              retention: 'Not loaded on a mismatch · matched by description',
              body: 'Each doc appears as id + description under its base directory, and is opened only after the agent judges relevance.',
              bestFor: 'Best for: large rule sets, Skills, and domain references.',
            },
          ],
        },
        demo: {
          eyebrow: 'AGENTS.md Builder demo',
          title: 'From Markdown sources to rules an agent actually follows.',
          body: 'Start with an explainer on rule bloat, the three read levels, and the rules.limit body budget, then watch an isolated VS Code / Kilo Code session inspect a 0.3.0 release against the required gate and on-demand index.',
          meta: '1m 35s · explainer animation + real Kilo Code session · narrated',
          link: { label: 'Open AGENTS.md Builder guide', link: rulesGuide },
        },
        quick: {
          eyebrow: 'AGENTS.md Builder quick start',
          title: 'Install, build, and verify rule documents.',
          body: 'Use uilo-agents-md locally or in CI in three steps.',
          link: { label: 'Read the full AGENTS.md Builder guide', link: rulesGuide },
          steps: [
            {
              index: '01',
              title: 'Install the rules tool',
              body: 'Add the rules builder and its config helper.',
              code: rulesInstall,
            },
            {
              index: '02',
              title: 'Build rule documents',
              body: 'Generate AGENTS.md and CLAUDE.md from your rule sources.',
              code: 'pnpm exec uilo-agents-md build',
            },
            {
              index: '03',
              title: 'Verify read-only',
              body: 'Run the rules check locally or in CI.',
              code: 'pnpm exec uilo-agents-md check --only agents --json',
            },
          ],
        },
      },
      {
        key: 'docs',
        index: '02',
        name: docsPackage,
        eyebrow: 'Uilo Press',
        title: 'Generate complete docs from source, config, and content.',
        body: 'uilo-press reads package config, TypeScript exports, CLI definitions, and bilingual content to generate READMEs, API references, VitePress pages, and LLM indexes, while reporting missing translations, template errors, and broken links.',
        features: [
          {
            title: 'Multiple inputs',
            body: 'Read package config, TSDoc, Commander definitions, and content.',
          },
          {
            title: 'One source for outputs',
            body: 'README, API tables, and VitePress pages share the same sources.',
          },
          {
            title: 'Early diagnostics',
            body: 'Surface missing translations, template errors, and broken links.',
          },
          {
            title: 'Agent index',
            body: 'Emit llms.txt and llms-full.txt with every site build.',
          },
        ],
        actions: [
          { label: 'Open Uilo Press guide', link: docsGuide },
          { label: 'View CLI reference', link: '/cli/cli-press' },
        ],
        install: {
          label: 'Install Uilo Press',
          note: 'Run at the project root to add it as a dev dependency.',
          code: docsInstall,
          copyLabel: 'Copy install command',
          copiedLabel: 'Copied',
        },
        flow: {
          title: 'From project inputs to docs outputs',
          body: 'Config, type declarations, and content sources produce consistent READMEs, API tables, and site pages.',
          inputsLabel: 'Project inputs',
          inputs: ['uilo.config.*', 'TSDoc + Commander', 'content/*.md'],
          command: 'uilo-press build --readmes',
          outputsLabel: 'Generated artifacts',
          outputs: [
            { name: 'README + API', note: 'generated from types and content' },
            { name: 'VitePress pages', note: 'navigation and search included' },
            { name: 'llms.txt', note: 'agent-readable documentation index' },
          ],
        },
        demo: {
          eyebrow: 'Uilo Press demo',
          title: 'From source and content to a bilingual README.',
          body: 'Read config, TSDoc, and bilingual content sources to generate READMEs, API references, VitePress pages, and llms.txt, then run a read-only check against those sources.',
          meta: '47s · narrated product walkthrough',
          link: { label: 'Open Uilo Press guide', link: docsGuide },
        },
        quick: {
          eyebrow: 'Uilo Press quick start',
          title: 'Install, generate, and verify package docs.',
          body: 'Use uilo-press locally or in CI in three steps.',
          link: { label: 'Read the full Uilo Press guide', link: docsGuide },
          steps: [
            {
              index: '01',
              title: 'Install the docs tool',
              body: 'Add the docs generator.',
              code: docsInstall,
            },
            {
              index: '02',
              title: 'Generate a README',
              body: 'Build the current package README from its sources.',
              code: 'pnpm exec uilo-press readme',
            },
            {
              index: '03',
              title: 'Verify read-only',
              body: 'Run the docs check locally or in CI.',
              code: 'pnpm exec uilo-press check --standalone --readmes',
            },
          ],
        },
      },
    ],
    packages: {
      eyebrow: 'Related packages',
      title: 'Engineering packages around the tools.',
      body: 'Add project config, docs themes, site plugins, or CLI localization where each project needs them.',
      allLink: { label: 'Browse libraries', link: '/packages/' },
      items: [
        {
          tag: 'Config',
          name: '@uilo/config',
          body: 'Build, test, lint, rules domains, and composeConfig behind one entry.',
          link: { label: 'Project Config', link: '/packages/config' },
        },
        {
          tag: 'Theme',
          name: '@uilo/docs-theme',
          body: 'Shared VitePress theme, table components, and Markdown plugins.',
          link: { label: 'Docs Theme', link: '/packages/docs-theme' },
        },
        {
          tag: 'Plugins',
          name: '@uilo/cli-docs-plugins',
          body: 'Official changelog, test-report, and playground metadata plugins.',
          link: { label: 'Docs Plugins', link: '/packages/cli-docs-plugins' },
        },
        {
          tag: 'i18n',
          name: '@uilo/cli-i18n',
          body: 'Locale detection, --lang, and local bundles for CLI tools.',
          link: { label: 'CLI i18n', link: '/packages/cli-i18n' },
        },
      ],
    },
    cta: {
      title: 'Find complete usage in the guides.',
      body: 'Read configuration, examples, and verification steps for each command, or browse the source on GitHub.',
      guide: { label: 'Browse all guides', link: guideHome },
      github: { label: 'View on GitHub', link: githubRepo },
    },
  },
};
