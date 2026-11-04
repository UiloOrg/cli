import { Command } from 'commander';
import { buildApp } from '@uilo/cli-build';
import { createApp } from '@uilo/cli-create';
import { runDev } from '@uilo/cli-dev';
import { publishApp } from '@uilo/cli-publish';
import { validateApp } from '@uilo/cli-validate';

const program = new Command();

program.name('uilo').description('Uilo 子应用工具链').version('0.1.0');

program
  .command('create <name>')
  .description('创建子应用脚手架')
  .action(async (name: string) => {
    await createApp(name);
  });

program
  .command('dev')
  .description('本地调试，模拟 AppContext 注入')
  .action(async () => {
    await runDev();
  });

program
  .command('build')
  .description('构建 asar、resources 与原生安装包')
  .action(async () => {
    await buildApp();
  });

program
  .command('validate')
  .description('校验版本约束与 resources 清单')
  .action(async () => {
    await validateApp();
  });

program
  .command('publish')
  .description('上传 resources 与平台元数据')
  .action(async () => {
    await publishApp();
  });

program.parse();
