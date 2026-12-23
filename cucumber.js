require('ts-node/register');
const { config } = require('./utils/config');

module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    require: ['steps/**/*.ts'],
    requireModule: ['ts-node/register'],
    format: ['progress', 'html:cucumber-report/report.html'],
    retry: config.retries,
    publishQuiet: true,
  },
};
