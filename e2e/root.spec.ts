import { expect, test } from '@playwright/test';

test.describe('Wurzeladresse nach Browsersprache', () => {
  test.describe('Browser mit Kiswahili landet auf Kiswahili', () => {
    test.describe('Kiswahili', () => {
      test.use({ locale: 'sw' });
      test('lands on /sw/', async ({ page }) => {
        await page.goto('/');
        await expect(page).toHaveURL(/\/sw\/$/);
        await expect(page.locator('html')).toHaveAttribute('lang', 'sw');
      });
    });

    test.describe('German', () => {
      test.use({ locale: 'de-DE' });
      test('lands on /en/', async ({ page }) => {
        await page.goto('/');
        await expect(page).toHaveURL(/\/en\/$/);
      });
    });

    test.describe('Kiswahili after English', () => {
      test.use({ locale: 'en-GB' });
      test('lands on /en/', async ({ page }) => {
        await page.goto('/');
        await expect(page).toHaveURL(/\/en\/$/);
      });
    });
  });

  test.describe('Wurzelseite ohne Skript', () => {
    test.use({ javaScriptEnabled: false, locale: 'sw' });
    test('shows a link to /en/ and to /sw/', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL(/\/$/);
      const main = page.getByRole('main');
      await expect(main.getByRole('link', { name: 'English' })).toHaveAttribute('href', '/en/');
      await expect(main.getByRole('link', { name: 'Kiswahili' })).toHaveAttribute('href', '/sw/');
    });
  });
});

test('answers an unknown address with the 404 page in both languages', async ({ page }) => {
  const response = await page.goto('/en/no-such-page/');
  expect(response?.status()).toBe(404);
  const main = page.getByRole('main');
  await expect(main.getByRole('link', { name: /start page/i })).toHaveAttribute('href', '/en/');
  await expect(main.getByRole('link', { name: /ukurasa wa mwanzo/i })).toHaveAttribute(
    'href',
    '/sw/',
  );
});
