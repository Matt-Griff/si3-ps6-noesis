import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
  reporter: [
    ['html', { 
      open: 'never',
      outputFolder: './e2e-results/playwright-report'
    }]
  ],
  use: {
    headless: true,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    video: 'on',
    screenshot: 'on',
    launchOptions: {
      slowMo: 250,
    },
  },
  outputDir: './e2e-results/tests-results', 
};

export default config;