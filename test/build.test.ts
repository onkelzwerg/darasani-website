/**
 * Tests against the build output in dist/ (website D11). Build first (`pnpm build && pnpm test`,
 * or `pnpm check`), so dist/ is fresh when they run.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { headersFor, parseHeaders } from '../e2e/headers-file.ts';
import { operator, show } from '../src/site.ts';

const dist = join(import.meta.dirname, '..', 'dist');
/** HTML of the page at `path` below dist/, e.g. `en/contact`. */
const page = (path: string) => readFileSync(join(dist, path, 'index.html'), 'utf8');
/** Text of the first element `tag`, without markup. */
const firstText = (html: string, tag: string) =>
  new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`)
    .exec(html)?.[1]
    ?.replace(/<[^>]+>/g, '')
    .trim();

describe('Gerüst', () => {
  it('builds a page for /en/ and /sw/', () => {
    expect(existsSync(join(dist, 'en', 'index.html'))).toBe(true);
    expect(existsSync(join(dist, 'sw', 'index.html'))).toBe(true);
  });
});

describe('Website auf Englisch und Kiswahili', () => {
  it('Startseite in beiden Sprachen', () => {
    const en = page('en');
    expect(en).toMatch(/<html lang="en"/);
    expect(firstText(en, 'h1')).toBe(
      'Know who has paid, who is in class and who is in the dorm tonight.',
    );
    const sw = page('sw');
    expect(sw).toMatch(/<html lang="sw"/);
    expect(firstText(sw, 'h1')).toBe(
      'Jua nani amelipa ada, nani yupo darasani na nani yupo bwenini usiku huu.',
    );
  });

  it('builds every page under the same path in both languages', () => {
    for (const path of ['contact', 'legal-notice', 'privacy']) {
      expect(page(`en/${path}`)).toMatch(/<html lang="en"/);
      expect(page(`sw/${path}`)).toMatch(/<html lang="sw"/);
    }
  });
});

describe('Keine Preisangaben', () => {
  /** The FAQ entry whose question is `question`: the whole <details> element. */
  const faq = (html: string, question: string) =>
    [...html.matchAll(/<details[\s\S]*?<\/details>/g)]
      .map((m) => m[0])
      .find((details) => details.includes(question));

  it.each([
    ['en', 'What does it cost?'],
    ['sw', 'Inagharimu kiasi gani?'],
  ])('Frage nach den Kosten (%s)', (lang, question) => {
    const entry = faq(page(lang), question);
    expect(entry).toBeTruthy();
    const answer = entry!.replace(/<summary[\s\S]*?<\/summary>/, '').replace(/<[^>]+>/g, ' ');
    // No amount: no digits, no currency.
    expect(answer).not.toMatch(/\d|TZS|Tsh|USD|EUR|€|\$/i);
    expect(entry).toContain(`href="/${lang}/contact/"`);
  });
});

describe('Startseite nach dem Board', () => {
  it('has the sections of the board, each reachable from the navigation', () => {
    for (const lang of ['en', 'sw']) {
      const html = page(lang);
      for (const id of ['features', 'roles', 'offline', 'privacy', 'faq']) {
        expect(html).toContain(`id="${id}"`);
      }
    }
  });

  it('follows PASTOR: problem, amplify, story, solution, transformation, offer, response', () => {
    for (const lang of ['en', 'sw']) {
      const html = page(lang);
      const ids = ['problem', 'amplify', 'story', 'features', 'roles', 'offer', 'cta'];
      const places = ids.map((id) => html.indexOf(`id="${id}-title"`));
      expect(places, lang).not.toContain(-1);
      expect(places, lang).toEqual([...places].sort((a, b) => a - b));
    }
  });

  it('does not advertise the PDPA or a registration that does not exist yet', () => {
    for (const path of ['en', 'sw', 'en/contact', 'sw/contact']) {
      expect(page(path), path).not.toMatch(
        /PDPA|PDPC|Personal Data Protection|Ulinzi wa Taarifa Binafsi/i,
      );
    }
  });

  it('labels the drawn app screens with the texts of the app', () => {
    const sw = page('sw');
    // packages/i18n/locales/sw: attendance.short, finance.fees.recordPayment, common.connection
    expect(sw).toContain('Weka malipo');
    expect(sw).toContain('Nje ya mtandao – kumbukumbu 2 zinasubiri kutumwa');
    expect(sw).toMatch(/>Y<\/span>[\s\S]*?>C<\/span>[\s\S]*?>H<\/span>[\s\S]*?>R<\/span>/);
    const en = page('en');
    expect(en).toContain('Record payment');
    expect(en).toContain('Offline – 2 entries waiting to be sent');
  });

  it('links the user guide in the language of the page', () => {
    expect(page('en')).toContain('href="https://docs.darasani.app/en/"');
    expect(page('sw')).toContain('href="https://docs.darasani.app/sw/"');
  });
});

describe('Impressum und Datenschutz von jeder Seite erreichbar', () => {
  /** Every HTML page of the build, as path below dist/ with its file. */
  const htmlFiles = (dir = dist): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) return htmlFiles(path);
      return entry.name.endsWith('.html') ? [path] : [];
    });
  const LEGAL: Record<string, { notice: string; privacy: string }> = {
    en: { notice: '/en/legal-notice/', privacy: '/en/privacy/' },
    sw: { notice: '/sw/legal-notice/', privacy: '/sw/privacy/' },
    de: { notice: '/de/impressum/', privacy: '/de/datenschutz/' },
  };
  /** The page at an address, e.g. /de/impressum/. */
  const target = (href: string) => page(href.replace(/^\/|\/$/g, ''));

  it('Impressum mit einem Klick', () => {
    const files = htmlFiles();
    // 4 pages each in en and sw, 2 in de, the root page and the 404 page
    expect(files.length).toBe(12);
    for (const file of files) {
      const html = readFileSync(file, 'utf8');
      const lang = /<html lang="(\w+)"/.exec(html)?.[1] ?? '';
      const expected = LEGAL[lang];
      expect(expected, file).toBeDefined();
      for (const kind of ['notice', 'privacy'] as const) {
        const href = new RegExp(`<a href="([^"]+)" data-footer-legal="${kind}"`).exec(html)?.[1];
        expect(href, `${file} ${kind}`).toBe(expected![kind]);
        // The link leads to the legal text in the language of the page.
        expect(target(href!)).toMatch(new RegExp(`<html lang="${lang}"`));
      }
    }
  });

  it('has the German legal texts at /de/impressum/ and /de/datenschutz/', () => {
    for (const path of ['impressum', 'datenschutz']) {
      expect(existsSync(join(dist, 'de', path, 'index.html')), path).toBe(true);
    }
    expect(firstText(target('/de/impressum/'), 'h1')).toBe('Impressum');
    expect(firstText(target('/de/datenschutz/'), 'h1')).toBe('Datenschutzerklärung');
    expect(firstText(target('/en/legal-notice/'), 'h1')).toBe('Legal notice');
    expect(firstText(target('/en/privacy/'), 'h1')).toBe('Privacy policy');
  });

  it('Deutsche Fassung ist maßgeblich', () => {
    const sw = page('sw/privacy');
    const notice = /<[^>]+data-authoritative[^>]*>([\s\S]*?)<\/(?:p|div|aside)>/.exec(sw)?.[0];
    expect(notice).toBeTruthy();
    expect(notice).toContain('href="/de/datenschutz/"');
    expect(notice).toMatch(/Kijerumani/);
    expect(page('sw/legal-notice')).toMatch(/data-authoritative[\s\S]*?href="\/de\/impressum\/"/);
    expect(page('en/privacy')).toMatch(/data-authoritative[\s\S]*?href="\/de\/datenschutz\/"/);
    expect(page('de/datenschutz')).not.toContain('data-authoritative');
  });

  it('fills in the details of the operator', () => {
    for (const path of ['en/legal-notice', 'sw/legal-notice', 'de/impressum', 'de/datenschutz']) {
      expect(existsSync(join(dist, path, 'index.html')), path).toBe(true);
      const html = page(path);
      expect(html, path).not.toContain('{{');
      for (const field of ['name', 'street', 'postcodeCity', 'email', 'phone'] as const) {
        expect(html, `${path} ${field}`).toContain(show(operator[field]));
      }
      expect(html, path).not.toMatch(/\[(?:Vor-|Straße|PLZ|E-Mail|Telefon)/);
    }
    expect(page('de/impressum')).toContain('Deutschland / Germany / Ujerumani');
  });

  it('offers email and phone only, no WhatsApp', () => {
    for (const path of ['en/contact', 'sw/contact', 'de/datenschutz', 'en/privacy', 'sw/privacy']) {
      expect(page(path), path).not.toMatch(/whatsapp|wa\.me/i);
    }
  });

  it('names a private person without the sections that do not apply', () => {
    const notice = page('de/impressum');
    for (const text of [
      'Rechtsform',
      'Vertreten durch',
      'Registereintrag',
      'Umsatzsteuer',
      'Verbraucherstreitbeilegung',
      '§ 18 Abs. 2',
    ]) {
      expect(notice, text).not.toContain(text);
    }
    expect(page('en/legal-notice')).not.toMatch(/Represented by|Register entry|§ 18 \(2\)/);
    expect(page('sw/legal-notice')).not.toMatch(/Anawakilishwa na|Usajili|§ 18 \(2\)/);
  });
});

describe('Sprachwechsel auf derselben Seite', () => {
  /** hreflang → href of the alternate links in the head of a page. */
  const alternates = (html: string) =>
    Object.fromEntries(
      [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [
        m[1],
        m[2],
      ]),
    );

  it('Alternative Sprachfassung angegeben', () => {
    expect(alternates(page('sw/privacy'))).toEqual({
      en: 'https://darasani.app/en/privacy/',
      sw: 'https://darasani.app/sw/privacy/',
      de: 'https://darasani.app/de/datenschutz/',
      'x-default': 'https://darasani.app/en/privacy/',
    });
    expect(alternates(page('en/contact'))).toEqual({
      en: 'https://darasani.app/en/contact/',
      sw: 'https://darasani.app/sw/contact/',
      'x-default': 'https://darasani.app/en/contact/',
    });
  });

  it('links the language switch to the same page in the other language', () => {
    const html = page('en/contact');
    expect(html).toMatch(/<a href="\/sw\/contact\/" hreflang="sw" lang="sw"/);
  });

  it('lists every page of both languages in sitemap.xml, with its alternates', () => {
    const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
    for (const path of ['', 'contact/', 'legal-notice/', 'privacy/']) {
      for (const lang of ['en', 'sw']) {
        expect(sitemap).toContain(`<loc>https://darasani.app/${lang}/${path}</loc>`);
      }
    }
    expect(sitemap).toContain('<loc>https://darasani.app/de/impressum/</loc>');
    expect(sitemap).toContain(
      '<xhtml:link rel="alternate" hreflang="sw" href="https://darasani.app/sw/contact/"/>',
    );
  });

  it('names the sitemap in robots.txt', () => {
    const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Sitemap: https://darasani.app/sitemap.xml');
  });
});

describe('Auslieferung über Cloudflare', () => {
  const root = join(import.meta.dirname, '..');
  const headers = (path: string) =>
    headersFor(parseHeaders(readFileSync(join(dist, '_headers'), 'utf8')), path);
  const CSP =
    "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; " +
    "connect-src 'none'; form-action 'self'; base-uri 'none'; object-src 'none'; " +
    "frame-ancestors 'none'";

  it('sends the security headers with every page and file', () => {
    for (const path of ['/', '/en/', '/de/datenschutz/', '/no-such-page/', '/_astro/x.css']) {
      expect(headers(path), path).toMatchObject({
        'content-security-policy': CSP,
        'strict-transport-security': 'max-age=31536000; includeSubDomains',
        'x-content-type-options': 'nosniff',
        'referrer-policy': 'strict-origin-when-cross-origin',
        'permissions-policy': 'camera=(), microphone=(), geolocation=()',
      });
    }
  });

  it('keeps the files with a hash for a year and leaves the pages to the default', () => {
    expect(headers('/_astro/Page.e6vzYrqk.css')['cache-control']).toBe(
      'public, max-age=31536000, immutable',
    );
    // HTML keeps Cloudflare's default, public, max-age=0, must-revalidate: like no-cache.
    expect(headers('/en/')['cache-control']).toBeUndefined();
  });

  it('serves dist/ with a slash after every page and 404.html for unknown paths', () => {
    // wrangler.jsonc: a Worker with static files only, no code of its own. JSON with comments
    // and trailing commas, as Wrangler reads it.
    const config = JSON.parse(
      readFileSync(join(root, 'wrangler.jsonc'), 'utf8')
        .replace(/^\s*\/\/.*$/gm, '')
        .replace(/,(\s*[}\]])/g, '$1'),
    ) as Record<string, unknown>;
    expect(config).toMatchObject({
      name: 'darasani-website',
      assets: {
        directory: './dist',
        html_handling: 'force-trailing-slash',
        not_found_handling: '404-page',
      },
      workers_dev: false,
      preview_urls: false,
      routes: [{ pattern: 'darasani.app', custom_domain: true }],
    });
    expect(config).not.toHaveProperty('main');
  });

  it.each([
    ['de/datenschutz', 'Cloudflare, Inc.', 'EU-US Data Privacy Framework', 'Art. 45 DSGVO'],
    ['en/privacy', 'Cloudflare, Inc.', 'EU-US Data Privacy Framework', 'Art. 45 GDPR'],
    ['sw/privacy', 'Cloudflare, Inc.', 'EU-US Data Privacy Framework', 'Ibara ya 45 GDPR'],
  ])('names Cloudflare as hoster and the transfer to the USA (%s)', (path, ...texts) => {
    const html = page(path);
    for (const text of texts) expect(html, text).toContain(text);
    expect(html).not.toContain('[Hoster, Name und Sitz]');
  });
});
