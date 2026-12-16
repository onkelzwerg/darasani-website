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
