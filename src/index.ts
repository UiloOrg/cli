import { createRequire } from 'node:module';
import { resolve } from 'node:path';

import { buildApp } from '@uilo/cli-build';
import { createApp } from '@uilo/cli-create';
import { runDev } from '@uilo/cli-dev';
import { resolveCliLocale } from '@uilo/cli-i18n';
import { publishApp } from '@uilo/cli-publish';
import { validateApp } from '@uilo/cli-validate';
import { Command } from 'commander';

import { createUiloI18n, createUiloReporter, pickUiText } from './i18n';

const pkg = createRequire(import.meta.url)('../package.json') as {
  description?: string;
  name: string;
  version: string;
};

const argv = process.argv.slice(2);

const resolveBootLocale = () => {
  try {
    return resolveCliLocale({ argv });
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
};

const locale = resolveBootLocale();
const i18n = createUiloI18n(argv);
const reporter = createUiloReporter(i18n, argv.includes('--json'));
const text = (zh: string, en: string) => pickUiText(locale, zh, en);

const program = new Command();

program
  .name('uilo')
  .description(text('Uilo 子应用工具链', 'Uilo app toolchain'))
  .version(pkg.version)
  .option('-l, --lang <locale>', text('输出语言', 'Output language'), 'en-US')
  .option('-j, --json', text('结构化输出', 'Structured output'));

program
  .command('create <name>')
  .alias('c')
  .description(text('创建子应用脚手架', 'Create an app scaffold'))
  .action(async (name: string) => {
    await createApp({
      targetDir: resolve(process.cwd(), name),
      appId: name,
      displayName: name,
    });
    reporter.success('cli.common.created', { name });
  });

program
  .command('dev')
  .alias('d')
  .description(text('本地调试，模拟 AppContext 注入', 'Run locally with AppContext injection'))
  .action(async () => {
    await runDev();
  });

program
  .command('build')
  .alias('b')
  .description(
    text('构建 asar、resources 与原生安装包', 'Build asar, resources and the native installer'),
  )
  .action(async () => {
    await buildApp({ projectDir: process.cwd() });
    reporter.success('cli.common.built', { name: pkg.name });
  });

program
  .command('validate')
  .alias('v')
  .description(
    text(
      '校验版本约束与 resources 清单',
      'Validate version constraints and the resources manifest',
    ),
  )
  .action(async () => {
    await validateApp();
  });

program
  .command('publish')
  .alias('p')
  .description(text('上传 resources 与平台元数据', 'Upload resources and platform metadata'))
  .action(async () => {
    const hubUrl = process.env.UILO_HUB_URL;
    const token = process.env.UILO_TOKEN;
    if (!hubUrl || !token) {
      reporter.error('cli.common.missingHub');
      process.exitCode = 1;
      return;
    }
    await publishApp({ projectDir: process.cwd(), hubUrl, token });
    reporter.success('cli.common.published', { name: pkg.name, version: pkg.version });
  });

program.parse();
