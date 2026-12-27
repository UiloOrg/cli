import { readFileSync } from 'node:fs';

import { mergeDocsNav, readDocsNav } from '@uilo/config/docs-site';
import { defineDocsSiteConfig } from '@uilo/docs-theme/config';

const sidebar = JSON.parse(readFileSync(new URL('./sidebar.json', import.meta.url), 'utf8'));
const generatedNav = readDocsNav(new URL('./nav.json', import.meta.url));

export default defineDocsSiteConfig({
  siteId: 'cli',
  title: 'Uilo CLI',
  description: {
    'en-US': 'Uilo command line tools and engineering libraries.',
    'zh-CN': 'Uilo 命令行工具与工程库。',
  },
  share: {
    image: { 'en-US': 'og-image.png', 'zh-CN': 'zh-CN/og-image.png' },
  },
  editLink: false,
  nav: mergeDocsNav(
    {
      'en-US': [
        {
          text: 'Guide',
          activeMatch: '/guide/',
          items: [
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
              items: [
                { text: 'Guide overview', link: '/guide/' },
                { text: 'FAQ & troubleshooting', link: '/guide/faq' },
              ],
            },
          ],
        },
        { text: 'CLI', link: '/cli/' },
        { text: 'Libraries', link: '/packages/' },
      ],
      'zh-CN': [
        {
          text: '指南',
          activeMatch: '/zh-CN/guide/',
          items: [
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
              items: [
                { text: '指南总览', link: '/zh-CN/guide/' },
                { text: 'FAQ 与排障', link: '/zh-CN/guide/faq' },
              ],
            },
          ],
        },
        { text: '命令行', link: '/zh-CN/cli/' },
        { text: '工具库', link: '/zh-CN/packages/' },
      ],
    },
    generatedNav,
  ),
  sidebar,
  themeConfig: {
    socialLinks: [{ icon: 'github', link: 'https://github.com/UiloOrg' }],
  },
});
