import * as fs from 'fs';
import * as path from 'path';

export const SUPPORTED_ENVS = ['qa', 'stage', 'prod'] as const;
export const SUPPORTED_BROWSERS = ['chromium', 'firefox', 'webkit'] as const;

export type EnvName = (typeof SUPPORTED_ENVS)[number];
export type BrowserName = (typeof SUPPORTED_BROWSERS)[number];

export interface EnvConfig {
  env: EnvName;
  baseUrl: string;
  browser: BrowserName;
  headless: boolean;
  video: boolean;
  retries: number;
  parallel: number;
  timeouts: { test: number; action: number; navigation: number; expect: number };
}

// Values come from config/<ENV>.json; ENV, BROWSER, HEADLESS and BASE_URL env vars override them.
function loadConfig(): EnvConfig {
  const env = (process.env.ENV ?? 'qa').toLowerCase();
  if (!SUPPORTED_ENVS.includes(env as EnvName)) {
    throw new Error(`Unsupported ENV "${env}". Use one of: ${SUPPORTED_ENVS.join(', ')}`);
  }

  const file = path.resolve(__dirname, '..', 'config', `${env}.json`);
  const fileConfig = JSON.parse(fs.readFileSync(file, 'utf-8')) as Omit<EnvConfig, 'env'>;

  const browser = (process.env.BROWSER ?? fileConfig.browser).toLowerCase();
  if (!SUPPORTED_BROWSERS.includes(browser as BrowserName)) {
    throw new Error(
      `Unsupported BROWSER "${browser}". Use one of: ${SUPPORTED_BROWSERS.join(', ')}`,
    );
  }

  return {
    ...fileConfig,
    env: env as EnvName,
    baseUrl: process.env.BASE_URL ?? fileConfig.baseUrl,
    browser: browser as BrowserName,
    headless:
      process.env.HEADLESS !== undefined ? process.env.HEADLESS !== 'false' : fileConfig.headless,
    video: process.env.VIDEO !== undefined ? process.env.VIDEO !== 'false' : fileConfig.video,
    retries: process.env.RETRIES !== undefined ? Number(process.env.RETRIES) : fileConfig.retries,
    parallel:
      process.env.PARALLEL !== undefined ? Number(process.env.PARALLEL) : fileConfig.parallel,
  };
}

export const config = loadConfig();
