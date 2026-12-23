import { createRequire } from 'node:module';

export default createRequire(import.meta.url)('./flaky-reporter.ts').default;
