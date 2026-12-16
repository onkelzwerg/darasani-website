import { expect, test } from '@playwright/test';

test.describe('Sprachwechsel auf derselben Seite', () => {
  test('Sprachwechsel bleibt auf der Kontaktseite', async ({ page }) => {
    await page.goto('/en/contact/');
    await page
      .getByRole('navigation', { name: 'Language' })
      .getByRole('link', { name: 'Kiswahili' })
      .click();
    await expect(page).toHaveURL(/\/sw\/contact\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'sw');
  });
});
