const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  testMatch: '**/pokemon.spec.js',
  timeout: 180000,
  expect: { timeout: 20000 },
  fullyParallel: false,
  retries: 0,
  workers: 1,

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  use: {
    headless: false,
    viewport: { width: 1280, height: 800 },
    screenshot: 'on',
    video: 'on',
    trace: 'retain-on-failure',
    bypassCSP: true,
    launchOptions: {
      slowMo: 500,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-blink-features=AutomationControlled',
        '--disable-features=IsolateOrigins,site-per-process',
      ],
    },
  },

  projects: [
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },  // Firefox: harder to detect
    },
  ],

  outputDir: 'test-results/',
});
