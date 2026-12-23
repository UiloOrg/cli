import { readFileSync } from 'node:fs';

import { mergeDocsNav, readDocsNav } from '@uilo/config/docs-site';
import { defineDocsSiteConfig } from '@uilo/docs-theme/config';

const sidebar = JSON.parse(readFileSync(new URL('./sidebar.json', import.meta.url), 'utf8'));
const generatedNav = readDocsNav(new URL('./nav.json', import.meta.url));

export default defineDocsSiteConfig({
  siteId: 'cli',
  title: 'Uilo CLI',
  description: 'Uilo command line tools and engineering libraries.',
  editLink: false,
  nav: mergeDocsNav(
    {
      'en-US': [
        {
          text: 'Guide',
          activeMatch: '/guide/',
          items: [
            {
              text: 'Rules',
              items: [
                { text: 'Rules quick start', link: '/guide/rules/' },
                { text: 'Read levels & context', link: '/guide/rules/context' },
                { text: 'Agents & CI', link: '/guide/rules/agents' },
              ],
            },
            {
              text: 'Docs',
              items: [
                { text: 'Docs quick start', link: '/guide/docs/' },
                { text: 'Sites, plugins & translation', link: '/guide/docs/site' },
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
              text: 'Rules',
              items: [
                { text: 'Rules 快速开始', link: '/zh-CN/guide/rules/' },
                { text: '读取层级与上下文', link: '/zh-CN/guide/rules/context' },
                { text: '接入主流 Agent 与 CI', link: '/zh-CN/guide/rules/agents' },
              ],
            },
            {
              text: 'Docs',
              items: [
                { text: 'Docs 快速开始', link: '/zh-CN/guide/docs/' },
                { text: '文档站、插件与翻译', link: '/zh-CN/guide/docs/site' },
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
