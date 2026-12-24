import { defineUiloConfig } from '@uilo/config/docs';
import { cli } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: cli,
  cli: {
    i18n: {
      source: 'zh-CN',
      default: 'en-US',
      locales: ['zh-CN', 'en-US'],
      dir: 'locales',
    },
  },
  docs: {
    package: {
      kind: 'cli',
      name: '@uilo/cli',
      slug: 'cli',
      siteId: 'cli',
      title: { 'zh-CN': 'Uilo 命令行入口', 'en-US': 'Uilo CLI Entry' },
      summary: {
        'zh-CN': '聚合 create / dev / build / validate / publish 等子应用生命周期命令。',
        'en-US':
          'Aggregates child-app lifecycle commands: create, dev, build, validate and publish.',
      },
      whenToUse: {
        'zh-CN': '日常开发、构建、校验与发布子应用时直接使用 uilo 命令。',
        'en-US':
          'Use the uilo command for day-to-day child-app development, build, validation and release.',
      },
      sitePath: 'cli/cli',
      category: { 'zh-CN': '命令行', 'en-US': 'CLI' },
      since: '0.1.2',
    },
    site: {
      siteId: 'cli',
      title: { 'zh-CN': 'Uilo CLI', 'en-US': 'Uilo CLI' },
      description: {
        'zh-CN': 'Uilo 命令行工具与工程库。',
        'en-US': 'Uilo command line tools and engineering libraries.',
      },
      readmes: true,
      input: {
        entries: [
          { dir: 'packages/agents-md', group: 'cli' },
          { dir: 'packages/press', group: 'cli' },
          { dir: 'packages/skeleton', group: 'cli' },
          { dir: 'packages/config', group: 'config' },
          { dir: 'packages/docs-theme', group: 'docs' },
          { dir: 'packages/docs-plugins', group: 'docs' },
          { dir: 'packages/cli-i18n', group: 'support' },
        ],
      },
      output: { root: 'docs' },
      ignore: [],
      components: 'theme',
      routes: {
        component: 'components',
        library: 'packages',
        cli: 'cli',
        guide: 'guide',
      },
      areas: [
        {
          id: 'cli',
          path: 'cli',
          title: { 'zh-CN': '命令行', 'en-US': 'CLI' },
          label: { 'zh-CN': '命令总览', 'en-US': 'All commands' },
          intro: {
            'zh-CN': 'Uilo CLI 可执行命令与命令行配套工具。',
            'en-US': 'Uilo CLI executables and command-line companions.',
          },
          kinds: ['cli'],
          groupOverrides: {
            'cli-press': { 'zh-CN': '命令行', 'en-US': 'CLI' },
          },
        },
        {
          id: 'libraries',
          path: 'packages',
          title: { 'zh-CN': '工具库', 'en-US': 'Libraries' },
          label: { 'zh-CN': '工具库总览', 'en-US': 'All libraries' },
          intro: {
            'zh-CN': '供子应用与工具链复用的工程库。',
            'en-US': 'Engineering libraries reused by child apps and toolchains.',
          },
          kinds: ['library', 'guide'],
          slugs: ['cli-press'],
        },
      ],
      overview: {
        style: 'list',
        path: 'tools',
        title: { 'zh-CN': 'CLI 与工具库', 'en-US': 'CLI & Libraries' },
        label: { 'zh-CN': '工具总览', 'en-US': 'All tools' },
        intro: {
          'zh-CN': '按类别浏览 Uilo CLI 与工程工具库，了解各自用途与适用场景。',
          'en-US':
            'Browse Uilo CLIs and engineering libraries by category to find the right tool for each task.',
        },
      },
      categories: {
        cli: { label: { 'zh-CN': '命令行', 'en-US': 'CLI' }, order: 10 },
        app: { label: { 'zh-CN': '应用开发', 'en-US': 'App Lifecycle' }, order: 20 },
        config: { label: { 'zh-CN': '工程配置', 'en-US': 'Project Config' }, order: 30 },
        docs: { label: { 'zh-CN': '文档工具链', 'en-US': 'Docs Toolchain' }, order: 40 },
        support: { label: { 'zh-CN': '测试与运行时', 'en-US': 'Testing & Runtime' }, order: 50 },
      },
      sidebar: {
        'zh-CN': {
          '/zh-CN/guide/': [
            {
              text: '开始',
              items: [{ text: '指南总览', link: '/zh-CN/guide/' }],
            },
            {
              text: 'AGENTS.md Builder',
              items: [
                { text: 'AGENTS.md Builder 快速开始', link: '/zh-CN/guide/agents-md/' },
                { text: '读取层级与上下文', link: '/zh-CN/guide/agents-md/context' },
                { text: '接入主流 Agent 与 CI', link: '/zh-CN/guide/agents-md/agents' },
                { text: '已有项目接入', link: '/zh-CN/guide/agents-md/existing-project' },
              ],
            },
            {
              text: 'Uilo Press',
              items: [
                { text: 'Uilo Press 快速开始', link: '/zh-CN/guide/press/' },
                { text: '文档站、插件与翻译', link: '/zh-CN/guide/press/site' },
              ],
            },
            {
              text: '帮助',
              items: [{ text: 'FAQ 与排障', link: '/zh-CN/guide/faq' }],
            },
          ],
        },
        'en-US': {
          '/guide/': [
            {
              text: 'Start',
              items: [{ text: 'Guide overview', link: '/guide/' }],
            },
            {
              text: 'AGENTS.md Builder',
              items: [
                { text: 'AGENTS.md Builder quick start', link: '/guide/agents-md/' },
                { text: 'Read levels & context', link: '/guide/agents-md/context' },
                { text: 'Agents & CI', link: '/guide/agents-md/agents' },
                { text: 'Existing project onboarding', link: '/guide/agents-md/existing-project' },
              ],
            },
            {
              text: 'Uilo Press',
              items: [
                { text: 'Uilo Press quick start', link: '/guide/press/' },
                { text: 'Sites, plugins & translation', link: '/guide/press/site' },
              ],
            },
            {
              text: 'Help',
              items: [{ text: 'FAQ & troubleshooting', link: '/guide/faq' }],
            },
          ],
        },
      },
    },
  },
});
