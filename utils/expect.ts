import { expect as baseExpect } from '@playwright/test';
import { config } from './config';

export const expect = baseExpect.configure({ timeout: config.timeouts.expect });
