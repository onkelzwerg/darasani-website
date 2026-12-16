/**
 * Tests against the build output in dist/ (website D11). `test` depends on `build` in
 * turbo.json, so dist/ is fresh when they run.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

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
      'Run your school from a phone. Even when the network is down.',
    );
    const sw = page('sw');
    expect(sw).toMatch(/<html lang="sw"/);
    expect(firstText(sw, 'h1')).toBe('Endesha shule yako kwa simu. Hata mtandao ukikatika.');
  });

  it('builds every page under the same path in both languages', () => {
    for (const path of ['contact', 'legal-notice', 'privacy']) {
      expect(page(`en/${path}`)).toMatch(/<html lang="en"/);
      expect(page(`sw/${path}`)).toMatch(/<html lang="sw"/);
    }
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
