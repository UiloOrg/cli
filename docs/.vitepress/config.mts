import { readFileSync } from 'node:fs';

import { defineDocsSiteConfig } from '@uilo/config/docs-site';
import { tableComponentPlugin } from '@uilo/docs-theme/markdown-table';

const sidebar = JSON.parse(readFileSync(new URL('./sidebar.json', import.meta.url), 'utf8'));

export default defineDocsSiteConfig({
  siteId: 'cli',
  title: 'Uilo CLI',
  description: 'Uilo command line tools and engineering libraries.',
  nav: {
    'en-US': [
      { text: 'CLI', link: '/cli/cli-publish' },
      { text: 'Libraries', link: '/packages/config' },
    ],
    'zh-CN': [
      { text: '命令行', link: '/zh-CN/cli/cli-publish' },
      { text: '工具库', link: '/zh-CN/packages/config' },
    ],
  },
  sidebar,
  themeConfig: {
    socialLinks: [{ icon: 'github', link: 'https://github.com/UiloOrg' }],
  },
  markdown: { config: (md) => md.use(tableComponentPlugin) },
});
