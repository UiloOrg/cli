import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  createCliI18n,
  createCliReporter,
  loadCliMessages,
  pickCliText,
  resolveCliI18nConfig,
  type CliI18n,
  type CliReporter,
} from '@uilo/cli-i18n';
import { loadUiloConfig } from '@uilo/config/docs';

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), '..');

const readConfig = () => {
  try {
    const loaded = loadUiloConfig(packageRoot);
    return resolveCliI18nConfig(loaded.config?.cli?.i18n ?? {});
  } catch {
    return resolveCliI18nConfig();
  }
};

const cliConfig = readConfig();
const messages = loadCliMessages([join(packageRoot, cliConfig.dir)], cliConfig.locales);

export const createUiloI18n = (argv: string[]): CliI18n =>
  createCliI18n({
    messages,
    argv,
    available: cliConfig.locales,
    defaultLocale: cliConfig.defaultLocale,
    sourceLocale: cliConfig.sourceLocale,
  });

export const pickUiText = (locale: string, zh: string, en: string) =>
  pickCliText({ 'zh-CN': zh, 'en-US': en }, locale);

export const createUiloReporter = (i18n: CliI18n, json: boolean): CliReporter =>
  createCliReporter({ i18n, json });
