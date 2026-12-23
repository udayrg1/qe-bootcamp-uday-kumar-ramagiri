import { Before, After, BeforeAll, AfterAll, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, firefox, webkit, Browser } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { CustomWorld } from './world';
import { loadTestData } from '../utils/json-loader';
import { config } from '../utils/config';

const launchers = { chromium, firefox, webkit };
const ROOT = path.resolve(__dirname, '..');
const VIDEO_DIR = path.join(ROOT, 'videos');
const TRACE_DIR = path.join(ROOT, 'traces');
const SCREENSHOT_DIR = path.join(ROOT, 'screenshots');

setDefaultTimeout(config.timeouts.test);

let browser: Browser;

BeforeAll(async () => {
  browser = await launchers[config.browser].launch({ headless: config.headless });
});

AfterAll(async () => {
  await browser.close();
});

Before(async function (this: CustomWorld, { pickle }) {
  this.testData = loadTestData(path.basename(pickle.uri, '.feature'), pickle.name);
  this.browser = browser;
  this.context = await browser.newContext({
    baseURL: config.baseUrl,
    ...(config.video && { recordVideo: { dir: VIDEO_DIR } }),
  });
  this.context.setDefaultTimeout(config.timeouts.action);
  this.context.setDefaultNavigationTimeout(config.timeouts.navigation);
  await this.context.tracing.start({ screenshots: true, snapshots: true });
  this.page = await this.context.newPage();
});

// Every scenario is traced and recorded, but artifacts are kept only for failed attempts.
// The attempt id keeps retried attempts of the same scenario from overwriting each other.
After(async function (this: CustomWorld, scenario) {
  const failed = scenario.result?.status === Status.FAILED;
  const artifactName = `${scenario.pickle.name.replace(/[^\w-]+/g, '_')}_${scenario.testCaseStartedId.slice(0, 8)}`;

  if (failed) {
    const screenshot = await this.page.screenshot({
      path: path.join(SCREENSHOT_DIR, `${artifactName}.png`),
    });
    this.attach(screenshot, 'image/png');
    await this.context.tracing.stop({ path: path.join(TRACE_DIR, `${artifactName}.zip`) });
  } else {
    await this.context.tracing.stop();
  }

  const video = this.page.video();
  await this.context.close();

  if (video) {
    if (failed) {
      const file = path.join(VIDEO_DIR, `${artifactName}.webm`);
      await video.saveAs(file);
      this.attach(fs.readFileSync(file), 'video/webm');
    }
    await video.delete();
  }
});
