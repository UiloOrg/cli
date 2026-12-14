import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'library',
      name: '@uilo/cli-docs-plugins',
      slug: 'cli-docs-plugins',
      siteId: 'cli',
      sitePath: 'packages/cli-docs-plugins',
      category: { 'zh-CN': '工具', 'en-US': 'Tools' },
      since: '0.1.0',
    },
  },
});
