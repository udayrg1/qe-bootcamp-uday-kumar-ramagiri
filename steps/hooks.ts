import { Before, After, BeforeAll, AfterAll, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, firefox, webkit, Browser } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { CustomWorld } from './world';
import { loadTestData } from '../utils/json-loader';
import { config } from '../utils/config';

const launchers = { chromium, firefox, webkit };
// Every scenario is recorded; the recording is deleted unless the scenario fails.
const VIDEO_DIR = path.resolve(__dirname, '..', 'videos');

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
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld, scenario) {
  const failed = scenario.result?.status === Status.FAILED;
  if (failed) {
    this.attach(await this.page.screenshot(), 'image/png');
  }

  const video = this.page.video();
  await this.context.close();

  if (video) {
    if (failed) {
      const file = path.join(VIDEO_DIR, `${scenario.pickle.name.replace(/[^\w-]+/g, '_')}.webm`);
      await video.saveAs(file);
      this.attach(fs.readFileSync(file), 'video/webm');
    }
    await video.delete();
  }
});
