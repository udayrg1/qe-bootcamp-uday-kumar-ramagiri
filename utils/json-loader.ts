import * as fs from 'fs';
import * as path from 'path';

const root = path.resolve(__dirname, '..');

function readJson<T>(...segments: string[]): T {
  return JSON.parse(fs.readFileSync(path.join(root, ...segments), 'utf-8')) as T;
}

export type LocatorMap = Record<string, string>;

export function loadLocators(pageName: string): LocatorMap {
  return readJson<LocatorMap>('locators', `${pageName}.page.json`);
}

export function resolveLocator(template: string, params: Record<string, string> = {}): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => {
    if (!(key in params)) throw new Error(`Missing locator parameter "${key}" in "${template}"`);
    return params[key];
  });
}

// Test data lives in testdata/<feature-file-name>.json, keyed by scenario name.
export function loadTestData<T = Record<string, unknown>>(
  featureName: string,
  scenarioName: string,
): T {
  const data = readJson<Record<string, T>>('testdata', `${featureName}.json`);
  if (!(scenarioName in data)) {
    throw new Error(`No test data for scenario "${scenarioName}" in testdata/${featureName}.json`);
  }
  return data[scenarioName];
}
