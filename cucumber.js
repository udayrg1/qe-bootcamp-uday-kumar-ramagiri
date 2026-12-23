require('ts-node/register/transpile-only');
const { config } = require('./utils/config');

module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    require: ['steps/**/*.ts'],
    requireModule: ['ts-node/register/transpile-only'],
    format: [
      'progress',
      'html:cucumber-report/report.html',
      'json:cucumber-report/cucumber.json',
      './reporters/flaky-reporter.mjs:cucumber-report/flaky-scenarios.json',
    ],
    retry: config.retries,
    parallel: config.parallel,
    publishQuiet: true,
  },
};
