import * as fs from 'fs';
import { Formatter } from '@cucumber/cucumber';
import type { IFormatterOptions } from '@cucumber/cucumber';

type Attempt = ReturnType<IFormatterOptions['eventDataCollector']['getTestCaseAttempts']>[number];

interface FlakyScenario {
  scenario: string;
  feature: string;
  failedAttempts: number;
}

// Lists scenarios that failed at least once but passed on a retry, which a plain green run would hide.
export default class FlakyReporter extends Formatter {
  constructor(options: IFormatterOptions) {
    super(options);
    options.eventBroadcaster.on('envelope', (envelope) => {
      if (envelope.testRunFinished) this.report();
    });
  }

  private findFlaky(): FlakyScenario[] {
    const byPickle = new Map<string, Attempt[]>();
    for (const attempt of this.eventDataCollector.getTestCaseAttempts()) {
      const list = byPickle.get(attempt.pickle.id) ?? [];
      list.push(attempt);
      byPickle.set(attempt.pickle.id, list);
    }

    const flaky: FlakyScenario[] = [];
    for (const attempts of byPickle.values()) {
      const last = attempts.reduce((a, b) => (b.attempt > a.attempt ? b : a));
      if (last.attempt > 0 && last.worstTestStepResult.status === 'PASSED') {
        flaky.push({
          scenario: last.pickle.name,
          feature: last.pickle.uri,
          failedAttempts: last.attempt,
        });
      }
    }
    return flaky;
  }

  private report(): void {
    const flaky = this.findFlaky();
    this.log(JSON.stringify(flaky, null, 2));
    if (flaky.length === 0) return;

    const lines = flaky.map(
      (f) =>
        `${f.feature} - "${f.scenario}" passed only after ${f.failedAttempts} failed attempt(s)`,
    );
    console.warn(
      `\nFLAKY SCENARIOS (${flaky.length}):\n${lines.map((l) => `  - ${l}`).join('\n')}`,
    );

    if (process.env.GITHUB_ACTIONS) {
      lines.forEach((l) => console.warn(`::warning title=Flaky scenario::${l}`));
    }
    if (process.env.GITHUB_STEP_SUMMARY) {
      const summary = [
        '### Flaky scenarios (passed only after a retry)',
        ...flaky.map(
          (f) => `- \`${f.feature}\` - ${f.scenario} (${f.failedAttempts} failed attempt(s))`,
        ),
        '',
      ].join('\n');
      fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
    }
  }
}
