import { defineConfig, devices } from '@playwright/test';

/** Port of `astro preview` for the end-to-end tests of the website. */
export const PORT = 4400;

/**
 * Website D11: the built site through `astro preview`, on a computer and on a 320 px phone in
 * Chromium, and on an iPhone in WebKit.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
    locale: 'en-GB',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    {
      name: 'phone-320',
      use: {
        ...devices['Pixel 7'],
        viewport: { width: 320, height: 640 },
        screen: { width: 320, height: 640 },
      },
    },
    { name: 'iphone', use: { ...devices['iPhone 15'] } },
  ],
  webServer: {
    // The build, as it will be served: test depends on build in turbo.json, e2e builds here.
    command: `pnpm build && pnpm exec astro preview --port ${PORT}`,
    url: `http://localhost:${PORT}/en/`,
    env: { ASTRO_TELEMETRY_DISABLED: '1' },
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
