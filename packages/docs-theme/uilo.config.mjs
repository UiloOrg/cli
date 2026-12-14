import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'library',
      name: '@uilo/docs-theme',
      slug: 'docs-theme',
      siteId: 'cli',
      sitePath: 'packages/docs-theme',
      category: { 'zh-CN': '工具', 'en-US': 'Tools' },
      since: '0.1.0',
    },
  },
});
