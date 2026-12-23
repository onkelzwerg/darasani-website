import { expect, test } from '@playwright/test';

/** Every page of the website, the 404 page included. */
const PAGES = [
  '/',
  '/en/',
  '/sw/',
  '/en/contact/',
  '/sw/contact/',
  '/en/legal-notice/',
  '/de/impressum/',
  '/de/datenschutz/',
  '/no-such-page/',
];

test.describe('Strenge Content-Security-Policy wie auf Cloudflare', () => {
  test.beforeEach(async ({ page }) => {
    // Collects what the policy blocks; init scripts run outside the policy of the page.
    await page.addInitScript(() => {
      const blocked: string[] = [];
      (window as unknown as { cspBlocked: string[] }).cspBlocked = blocked;
      document.addEventListener('securitypolicyviolation', (event) =>
        blocked.push(`${event.violatedDirective} ${event.blockedURI}`),
      );
    });
  });

  test('blocks nothing the website needs', async ({ page }) => {
    for (const path of PAGES) {
      const response = await page.goto(path, { waitUntil: 'networkidle' });
      expect(response!.headers()['content-security-policy'], path).toContain("default-src 'none'");
      const blocked = await page.evaluate(
        () => (window as unknown as { cspBlocked: string[] }).cspBlocked,
      );
      expect(blocked, path).toEqual([]);
    }
  });

  test('styles, fonts and the script work under the policy', async ({ page }) => {
    await page.goto('/en/contact/');
    // The stylesheet is applied, the font loaded, and the script shows the form.
    const font = await page.evaluate(async () => {
      await document.fonts.ready;
      return [...document.fonts].some((face) => face.status === 'loaded');
    });
    expect(font).toBe(true);
    await expect(page.locator('body')).not.toHaveCSS('margin', '8px');
    await expect(page.getByRole('form', { name: 'Contact form' })).toBeVisible();
  });
});
