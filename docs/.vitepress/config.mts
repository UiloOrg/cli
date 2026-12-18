import { readFileSync } from 'node:fs';

import { defineDocsSiteConfig } from '@uilo/docs-theme/config';

const sidebar = JSON.parse(readFileSync(new URL('./sidebar.json', import.meta.url), 'utf8'));

export default defineDocsSiteConfig({
  siteId: 'cli',
  title: 'Uilo CLI',
  description: 'Uilo command line tools and engineering libraries.',
  nav: {
    'en-US': [
      { text: 'CLI', link: '/cli/' },
      { text: 'Libraries', link: '/packages/' },
    ],
    'zh-CN': [
      { text: '命令行', link: '/zh-CN/cli/' },
      { text: '工具库', link: '/zh-CN/packages/' },
    ],
  },
  sidebar,
  themeConfig: {
    socialLinks: [{ icon: 'github', link: 'https://github.com/UiloOrg' }],
  },
});
