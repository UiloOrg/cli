#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { createCliI18n, loadCliMessages } from '@uilo/cli-i18n';
import { Command } from 'commander';

const STEPS = [
  'format:check',
  'lint',
  'lint:style',
  'units:check',
  'typecheck',
  'test',
  'test:rules',
  'docs:build',
];

const rawArgs = process.argv.slice(2);
const localesDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'locales');
const i18n = createCliI18n({ messages: loadCliMessages([localesDir]), argv: rawArgs });
const t = (key, params) => i18n.format(key, params);

const run = (options) => {
  const root = path.resolve(options.root || process.cwd());
  const pkgFile = path.join(root, 'package.json');
  if (!fs.existsSync(pkgFile)) {
    console.error(t('cli.ci.error.missingPackage', { root }));
    process.exitCode = 1;
    return;
  }
  const pkg = JSON.parse(fs.readFileSync(pkgFile, 'utf8'));
  const failures = [];
  for (const step of STEPS) {
    if (!pkg.scripts?.[step]) {
      console.info(t('cli.ci.skip', { step }));
      continue;
    }
    console.info(t('cli.ci.running', { step }));
    try {
      execFileSync('pnpm', ['run', step], { cwd: root, stdio: 'inherit' });
    } catch {
      failures.push(step);
    }
  }
  if (options.json) {
    console.info(JSON.stringify({ ok: failures.length === 0, failures }));
  } else if (failures.length) {
    console.info(t('cli.ci.resultFailed', { steps: failures.join(', ') }));
  } else {
    console.info(t('cli.ci.resultPassed'));
  }
  if (failures.length) process.exitCode = 1;
};

const program = new Command();
program
  .name('uilo-ci')
  .description(t('cli.ci.help.description'))
  .option('-r, --root <dir>', t('cli.ci.help.root'))
  .option('-l, --lang <locale>', t('cli.ci.help.lang'))
  .option('-j, --json', t('cli.ci.help.json'))
  .action(run);

program.parse(rawArgs, { from: 'user' });
