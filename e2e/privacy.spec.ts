import { expect, test } from '@playwright/test';

/** Every page of the website, the 404 page included. */
const PAGES = [
  '/',
  '/en/',
  '/sw/',
  '/en/contact/',
  '/sw/contact/',
  '/en/legal-notice/',
  '/sw/legal-notice/',
  '/en/privacy/',
  '/sw/privacy/',
  '/de/impressum/',
  '/de/datenschutz/',
  '/no-such-page/',
];

test.describe('Keine Cookies, kein Tracking, keine fremden Server', () => {
  test('Keine Anfrage an fremde Hosts', async ({ page, baseURL }) => {
    const own = new URL(baseURL!).origin;
    const requests: string[] = [];
    page.on('request', (request) => requests.push(request.url()));

    for (const path of PAGES) {
      await page.goto(path, { waitUntil: 'networkidle' });
      // Scroll once through the page, so lazy content would load as well.
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForLoadState('networkidle');
    }

    expect(requests.length).toBeGreaterThan(PAGES.length);
    const foreign = requests.filter((url) => new URL(url).origin !== own);
    expect(foreign).toEqual([]);
  });

  test('Keine Cookies nach dem Besuch', async ({ page, context }) => {
    await page.goto('/en/');
    await page.goto('/en/contact/');
    const form = page.getByRole('form', { name: 'Contact form' });
    await form.getByLabel('Your name').fill('Neema Joseph');
    await form.getByLabel('School or organisation').fill('Upendo Primary');
    await form.getByLabel('Phone or WhatsApp').fill('0754 123 456');
    await form.getByLabel('Message').fill('We would like to see darasani.');
    await form.getByRole('checkbox').check();
    await form.getByRole('button', { name: 'Send message' }).click();
    await expect(page.getByRole('status')).toBeVisible();
    await page.goto('/en/legal-notice/');

    expect(await context.cookies()).toEqual([]);
    const storage = await page.evaluate(() => ({
      local: localStorage.length,
      session: sessionStorage.length,
      cookie: document.cookie,
    }));
    expect(storage).toEqual({ local: 0, session: 0, cookie: '' });
  });
});
