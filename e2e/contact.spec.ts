import { expect, test, type Page } from '@playwright/test';

const ENTRY = {
  name: 'Neema Joseph',
  school: 'Upendo Primary & Nursery',
  phone: '0754 123 456',
  message: 'We would like to see darasani.\nCan you come on a Monday?',
};

/** Fills the form in English; `skip` leaves fields empty, `consent` ticks the box. */
async function fill(page: Page, { skip = [] as string[], consent = true } = {}) {
  const form = page.getByRole('form', { name: 'Contact form' });
  if (!skip.includes('name')) await form.getByLabel('Your name').fill(ENTRY.name);
  await form.getByLabel('Your role').selectOption({ label: 'Head teacher' });
  if (!skip.includes('school')) await form.getByLabel('School or organisation').fill(ENTRY.school);
  if (!skip.includes('phone')) await form.getByLabel('Phone or WhatsApp').fill(ENTRY.phone);
  if (!skip.includes('message')) await form.getByLabel('Message').fill(ENTRY.message);
  if (consent) await form.getByRole('checkbox').check();
  return form;
}

/** The address of the email link in the contact details, without `mailto:`. */
async function contactAddress(page: Page): Promise<string> {
  const href = await page
    .getByRole('main')
    .locator('dl a[href^="mailto:"]')
    .first()
    .getAttribute('href');
  return href!.slice('mailto:'.length);
}

test.describe('Kontakt ohne Server', () => {
  test('Formular öffnet vorbereitete E-Mail', async ({ page }) => {
    await page.goto('/en/contact/');
    const to = await contactAddress(page);
    const form = await fill(page);
    await form.getByRole('button', { name: 'Send message' }).click();

    const notice = page.getByRole('status');
    await expect(notice).toBeVisible();
    const href = await notice
      .getByRole('link', { name: 'open the prepared email' })
      .getAttribute('href');
    expect(href!.startsWith(`mailto:${to}?subject=`)).toBe(true);
    const body = decodeURIComponent(href!.split('&body=')[1] ?? '');
    for (const value of [ENTRY.name, 'Head teacher', ENTRY.school, ENTRY.phone]) {
      expect(body).toContain(value);
    }
    expect(body).toContain(ENTRY.message.replace('\n', '\r\n'));
    await expect(form.locator('[aria-invalid="true"]')).toHaveCount(0);
  });

  test('Pflichtfeld fehlt', async ({ page }) => {
    await page.goto('/en/contact/');
    const form = await fill(page, { skip: ['phone'] });
    await form.getByRole('button', { name: 'Send message' }).click();

    await expect(page.getByRole('status')).toBeHidden();
    const phone = form.getByLabel('Phone or WhatsApp');
    await expect(phone).toHaveAttribute('aria-invalid', 'true');
    await expect(phone).toHaveAccessibleDescription(/enter a phone or WhatsApp number/);
    await expect(form.getByText('Please enter a phone or WhatsApp number.')).toBeVisible();
    await expect(phone).toBeFocused();
    // The other fields are fine.
    await expect(form.locator('[aria-invalid="true"]')).toHaveCount(1);
  });

  test('focuses the first of several missing fields and clears an error once it is fixed', async ({
    page,
  }) => {
    await page.goto('/en/contact/');
    const form = await fill(page, { skip: ['name', 'message'] });
    await form.getByRole('button', { name: 'Send message' }).click();
    const name = form.getByLabel('Your name');
    await expect(name).toBeFocused();
    await expect(form.locator('[aria-invalid="true"]')).toHaveCount(2);

    await name.fill(ENTRY.name);
    await form.getByLabel('Message').fill(ENTRY.message);
    await form.getByRole('button', { name: 'Send message' }).click();
    await expect(form.locator('[aria-invalid="true"]')).toHaveCount(0);
    await expect(page.getByRole('status')).toBeVisible();
  });

  test('Ohne Zustimmung kein Absenden', async ({ page }) => {
    await page.goto('/en/contact/');
    const form = await fill(page, { consent: false });
    await form.getByRole('button', { name: 'Send message' }).click();

    await expect(page.getByRole('status')).toBeHidden();
    const consent = form.getByRole('checkbox');
    await expect(consent).toHaveAttribute('aria-invalid', 'true');
    await expect(consent).toBeFocused();
    await expect(consent).toHaveAccessibleDescription(/agree/);
    await expect(form.getByText('Please agree so that we can answer your request.')).toBeVisible();
  });

  test('shows the errors in Kiswahili on the Kiswahili page', async ({ page }) => {
    await page.goto('/sw/contact/');
    const form = page.getByRole('form', { name: 'Fomu ya mawasiliano' });
    await form.getByRole('button', { name: 'Tuma ujumbe' }).click();
    await expect(form.getByText('Tafadhali andika jina lako.')).toBeVisible();
    await expect(form.getByLabel('Jina lako')).toBeFocused();
  });

  test('ignores a form whose hidden spam field is filled', async ({ page }) => {
    await page.goto('/en/contact/');
    const form = await fill(page);
    await form.locator('input[name="website"]').fill('https://spam.example', { force: true });
    await form.getByRole('button', { name: 'Send message' }).click();
    await expect(page.getByRole('status')).toBeHidden();
  });

  test('links the privacy policy next to the consent', async ({ page }) => {
    await page.goto('/en/contact/');
    await expect(
      page
        .getByRole('form', { name: 'Contact form' })
        .getByRole('link', { name: 'Privacy policy' }),
    ).toHaveAttribute('href', '/en/privacy/');
  });
});

test.describe('Kontakt ohne Server', () => {
  test.use({ javaScriptEnabled: false });

  test('Kontakt ohne JavaScript', async ({ page }) => {
    for (const lang of ['en', 'sw']) {
      await page.goto(`/${lang}/contact/`);
      const details = page.getByRole('main').locator('dl');
      await expect(details.locator('a[href^="mailto:"]')).toBeVisible();
      await expect(details.locator('a[href^="tel:"]')).toBeVisible();
      await expect(details.locator('a[href^="https://wa.me/"]')).toBeVisible();
      // Without the script the form cannot send anything, so it is not shown.
      await expect(page.locator('form')).toBeHidden();
    }
  });
});
