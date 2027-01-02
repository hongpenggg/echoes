import { existsSync } from 'node:fs';
import { defineConfig } from '@playwright/test';

const preinstalled = '/opt/pw-browsers/chromium';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: 'http://localhost:4173',
    trace: 'on-first-retry',
    launchOptions: existsSync(preinstalled) ? { executablePath: preinstalled } : {},
  },
  // Production build, with the clearly labelled mock provider behind /api.
  webServer: {
    command: 'npm run preview',
    url: 'http://localhost:4173',
    env: { ECHOES_MOCK_AI: '1' },
    reuseExistingServer: !process.env.CI,
  },
});
