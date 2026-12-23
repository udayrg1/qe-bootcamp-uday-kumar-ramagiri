import * as fs from 'fs';
import * as path from 'path';

// Fails when a page object uses a locator key that is missing from locators/<page>.page.json.
const root = path.resolve(__dirname, '..');
const pagesDir = path.join(root, 'pages');
const locatorsDir = path.join(root, 'locators');

let errors = 0;

for (const file of fs.readdirSync(pagesDir).filter((f) => f.endsWith('.ts'))) {
  const source = fs.readFileSync(path.join(pagesDir, file), 'utf-8');
  const pageName = source.match(/loadLocators\(\s*['"]([\w-]+)['"]\s*\)/)?.[1];
  if (!pageName) continue;

  const jsonFile = path.join(locatorsDir, `${pageName}.page.json`);
  if (!fs.existsSync(jsonFile)) {
    console.error(`pages/${file}: locators/${pageName}.page.json does not exist`);
    errors++;
    continue;
  }

  const defined = new Set(Object.keys(JSON.parse(fs.readFileSync(jsonFile, 'utf-8'))));
  const used = new Set([...source.matchAll(/\blocators\.(\w+)/g)].map((m) => m[1]));

  for (const key of used) {
    if (!defined.has(key)) {
      console.error(
        `pages/${file}: locator "${key}" is not defined in locators/${pageName}.page.json`,
      );
      errors++;
    }
  }
  for (const key of defined) {
    if (!used.has(key)) {
      console.warn(`locators/${pageName}.page.json: locator "${key}" is not used by pages/${file}`);
    }
  }
}

if (errors > 0) process.exit(1);
console.log('Locator check passed');
