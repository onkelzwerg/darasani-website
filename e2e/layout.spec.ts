import { readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { expect, test, type Page } from '@playwright/test';

/** Every page of the build: each index.html under dist/ as its address, plus the 404 page. */
function builtPages(): string[] {
  const dist = join(import.meta.dirname, '..', 'dist');
  const pages: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name === 'index.html') {
        const folder = relative(dist, dir).split(sep).join('/');
        pages.push(folder ? `/${folder}/` : '/');
      }
    }
  };
  walk(dist);
  return [...pages.sort(), '/no-such-page/'];
}

const PAGES = builtPages();
const PHONE = { width: 320, height: 640 };

/** Controls that are not part of running text and must be at least 44 × 44 px (D10). */
async function smallControls(page: Page): Promise<string[]> {
  return page.evaluate(() =>
    [...document.querySelectorAll('a, button, summary, input, select, textarea, label')]
      .filter((el) => {
        const box = el.getBoundingClientRect();
        if (box.width === 0 && box.height === 0) return false; // hidden
        if (el.closest('.skip-link, [data-phone-frame]')) return false;
        if (el.matches('a') && el.closest('p, dd, li > p')) return false; // link in running text
        if (el.matches('label') && !el.querySelector('input')) return false;
        return box.width < 44 || box.height < 44;
      })
      .map((el) => {
        const box = el.getBoundingClientRect();
        return `${el.tagName.toLowerCase()} "${(el.textContent ?? '').trim().slice(0, 30)}" ${Math.round(box.width)}×${Math.round(box.height)}`;
      }),
  );
}

test.describe('Auf Telefon und Computer nutzbar', () => {
  test.describe('Kein seitliches Scrollen auf dem Telefon', () => {
    for (const path of PAGES) {
      test(`${path} is not wider than 320 px`, async ({ page }) => {
        await page.setViewportSize(PHONE);
        await page.goto(path);
        const width = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(width).toBeLessThanOrEqual(PHONE.width);
      });
    }
  });

  test.describe('Menü auf dem Telefon', () => {
    const ENTRIES = [
      ['Features', '/en/#features'],
      ['For your school', '/en/#roles'],
      ['Offline', '/en/#offline'],
      ['Data protection', '/en/#privacy'],
      ['FAQ', '/en/#faq'],
      ['Contact us', '/en/contact/'],
    ] as const;

    for (const [name, target] of ENTRIES) {
      test(`reaches "${name}" with one tap from the menu`, async ({ page }) => {
        await page.setViewportSize(PHONE);
        await page.goto('/en/contact/');
        const button = page.getByRole('button', { name: 'Menu' });
        await expect(button).toHaveAttribute('aria-expanded', 'false');
        await button.click();
        await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
          'aria-expanded',
          'true',
        );

        const nav = page.getByRole('navigation', { name: 'Main' });
        for (const [entry] of ENTRIES) {
          await expect(nav.getByRole('link', { name: entry, exact: true })).toBeVisible();
        }
        await nav.getByRole('link', { name, exact: true }).click();
        await expect(page).toHaveURL(new RegExp(`${target.replace(/[.#/]/g, '\\$&')}$`));
        await expect(page.getByRole('button', { name: 'Menu' })).toHaveAttribute(
          'aria-expanded',
          'false',
        );
      });
    }

    test('closes with Escape and returns focus to the menu button', async ({ page }) => {
      await page.setViewportSize(PHONE);
      await page.goto('/sw/');
      const button = page.locator('[aria-controls="site-nav"]');
      await button.click();
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      await page.keyboard.press('Escape');
      await expect(button).toHaveAttribute('aria-expanded', 'false');
      await expect(button).toBeFocused();
    });

    test('shows the navigation without the menu on the computer', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto('/en/');
      await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();
      await expect(
        page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Features' }),
      ).toBeVisible();
    });
  });

  test('shows the phones in real size, 414 × 868 px, also on a 320 px phone', async ({ page }) => {
    for (const viewport of [PHONE, { width: 1280, height: 800 }]) {
      await page.setViewportSize(viewport);
      for (const lang of ['en', 'sw']) {
        await page.goto(`/${lang}/`);
        const phones = page.locator('[data-phone-frame]');
        await expect(phones).toHaveCount(2);
        for (const phone of await phones.all()) {
          const box = await phone.boundingBox();
          expect(box && [box.width, box.height]).toEqual([414, 868]);
        }
      }
    }
  });

  test.describe('controls are at least 44 × 44 px', () => {
    for (const path of PAGES) {
      test(`${path} on the phone and the computer`, async ({ page }) => {
        for (const viewport of [PHONE, { width: 1280, height: 800 }]) {
          await page.setViewportSize(viewport);
          await page.goto(path);
          const button = page.locator('[aria-controls="site-nav"]');
          if (await button.isVisible()) await button.click();
          expect(await smallControls(page), `${viewport.width} px`).toEqual([]);
        }
      });
    }
  });
});
