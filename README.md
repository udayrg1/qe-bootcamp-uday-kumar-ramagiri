# Demoblaze Cucumber + Playwright framework

BDD UI test framework (Cucumber.js, Playwright, TypeScript) for https://www.demoblaze.com/.

## Setup

```bash
npm ci
npx playwright install chromium firefox webkit
```

## Folder structure

| Folder       | Purpose                                                         |
| ------------ | --------------------------------------------------------------- |
| `features/`  | Gherkin feature files                                           |
| `steps/`     | Step definitions, hooks and the Cucumber World                  |
| `pages/`     | Page objects                                                    |
| `locators/`  | One JSON file per page (`<page>.page.json`)                     |
| `testdata/`  | One JSON file per feature file, keyed by scenario name          |
| `config/`    | Per-environment settings (`qa.json`, `stage.json`, `prod.json`) |
| `utils/`     | Config, JSON loading and configured `expect`                    |
| `reporters/` | Custom Cucumber formatter that reports flaky scenarios          |
| `scripts/`   | Static checks (locator validation)                              |

## Running tests

| Command                                        | What it does                       |
| ---------------------------------------------- | ---------------------------------- |
| `npm run test:smoke`                           | Only scenarios tagged `@smoke`     |
| `npm test`                                     | All scenarios                      |
| `npm run test:qa` / `test:stage` / `test:prod` | Run against a specific environment |
| `npm run test:headed`                          | Show the browser                   |

Settings come from `config/<ENV>.json` and can be overridden with environment variables:

| Variable   | Values                          | Default (from config file) |
| ---------- | ------------------------------- | -------------------------- |
| `ENV`      | `qa`, `stage`, `prod`           | `qa`                       |
| `BROWSER`  | `chromium`, `firefox`, `webkit` | `chromium`                 |
| `HEADLESS` | `true`, `false`                 | `true`                     |
| `BASE_URL` | any URL                         | `baseUrl` in config        |
| `VIDEO`    | `true`, `false`                 | `true`                     |
| `RETRIES`  | number                          | per environment            |
| `PARALLEL` | number of parallel workers      | `2`                        |

Example: `npx cross-env ENV=stage BROWSER=firefox npm run test:smoke`

## Test data and locators

- Locators live in `locators/<page>.page.json`. Parameterised locators use placeholders such as `{name}`.
- Test data lives in `testdata/<feature-file-name>.json`, keyed by the exact scenario name.

## Failure diagnostics and reports

On a failed attempt the framework saves a screenshot (`screenshots/`), a Playwright trace (`traces/`) and a video (`videos/`). Open a trace with `npx playwright show-trace traces/<file>.zip`.

Reports are written to `cucumber-report/`:

- `report.html` - HTML report with screenshot and video attached
- `cucumber.json` - Cucumber JSON output
- `flaky-scenarios.json` - scenarios that failed and then passed on retry. These are also printed to the console and added to the GitHub job summary.

## Quality checks

`npm run validate` runs all of these, and CI runs it before the tests:

- `npm run typecheck` - TypeScript
- `npm run lint` - ESLint
- `npm run format:check` - Prettier (`npm run format` fixes formatting)
- `npm run validate:locators` - every locator key used by a page object exists in its JSON file
- `npm run dry-run` - finds undefined or ambiguous steps without opening a browser

## CI

`.github/workflows/e2e.yml` runs the `@smoke` tests on pull requests to `main` and on pushes to `main`. It can also be started manually with a chosen environment and browser. The report is always uploaded, and screenshots, traces and videos are uploaded when the run fails.
