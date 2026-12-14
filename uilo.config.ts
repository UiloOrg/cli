import { defineUiloConfig } from '@uilo/config/docs';
import { cli } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: cli,
  docs: {
    package: {
      kind: 'library',
      name: '@uilo/cli',
      slug: 'cli',
      siteId: 'cli',
      sitePath: '/',
      category: { 'zh-CN': '命令行', 'en-US': 'CLI' },
      since: '0.1.2',
    },
    site: {
      siteId: 'cli',
      outDir: 'docs',
      sources: [{ dir: 'packages', group: 'cli' }],
      ignore: [],
      components: 'theme',
      routes: {
        component: 'components',
        library: 'packages',
        cli: 'cli',
        guide: 'guide',
      },
      categories: {
        cli: { label: { 'zh-CN': '命令行', 'en-US': 'CLI' }, order: 10 },
        tools: { label: { 'zh-CN': '工具', 'en-US': 'Tools' }, order: 20 },
      },
    },
  },
});
