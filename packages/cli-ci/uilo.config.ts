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
      title: { 'zh-CN': 'CI 编排工具', 'en-US': 'CI Orchestrator' },
      summary: {
        'zh-CN': '按固定顺序执行当前仓库已有的检查脚本，缺少的步骤自动跳过。',
        'en-US':
          'Runs existing check scripts of a repository in a fixed order and skips missing ones.',
      },
      whenToUse: {
        'zh-CN': '在子仓本地或 CI 中统一触发格式、lint、类型、测试与文档检查时使用。',
        'en-US':
          'Use locally or in CI to run format, lint, type, test and docs checks consistently.',
      },
      kind: 'cli',
      name: '@uilo/cli-ci',
      slug: 'cli-ci',
      siteId: 'cli',
      sitePath: 'cli/cli-ci',
      category: { 'zh-CN': '命令行', 'en-US': 'CLI' },
    },
  },
});
