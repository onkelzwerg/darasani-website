/**
 * The checks after the build (website D3, D7, D8), against small fixture sites under
 * test/fixtures/ that are built into temporary folders.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { join } from 'node:path';
import {
  filesBelow,
  foreignResources,
  openPlaceholders,
  storageApis,
  unreviewedTexts,
} from '../src/checks/index.ts';
import { operator, placeholder } from '../src/site.ts';
import { build, root, type Build } from './fixture-build.ts';

describe('Website auf Englisch und Kiswahili', () => {
  let result: Build;
  beforeAll(() => {
    result = build('missing-sw');
  });
  afterAll(() => result.cleanup());

  it('Fehlende Sprachfassung verhindert den Build', () => {
    expect(result.ok).toBe(false);
    expect(result.output).toContain('/sw/about/');
  });

  it('lists the Kiswahili texts nobody has reviewed yet', () => {
    expect(unreviewedTexts()).toContain('src/content/sw.ts');
  });

  it('lists the Kiswahili legal texts nobody has reviewed yet', () => {
    const unreviewed = unreviewedTexts();
    expect(unreviewed).toContain('src/legal/sw/legal-notice.md');
    expect(unreviewed).toContain('src/legal/sw/privacy.md');
    expect(unreviewed).not.toContain('src/legal/de/privacy.md');
  });
});

describe('Freigabe nur mit vollständigen Angaben des Betreibers', () => {
  it('finds the values of the operator that are still placeholders', () => {
    expect(
      openPlaceholders({
        name: 'Darasani GmbH',
        street: placeholder('Straße und Hausnummer'),
        country: 'Deutschland',
        email: placeholder('E-Mail-Adresse'),
      }),
    ).toEqual([
      { field: 'street', label: 'Straße und Hausnummer' },
      { field: 'email', label: 'E-Mail-Adresse' },
    ]);
    expect(openPlaceholders({ name: 'Darasani GmbH', register: null })).toEqual([]);
  });

  describe('with details that are still open', () => {
    let release: Build;
    let development: Build;
    beforeAll(() => {
      release = build('open-details', { WEBSITE_RELEASE: '1' });
      development = build('open-details', { WEBSITE_RELEASE: '' });
    });
    afterAll(() => {
      release.cleanup();
      development.cleanup();
    });

    it('Platzhalter verhindern die Freigabe', () => {
      expect(release.ok).toBe(false);
      expect(release.output).toContain('WEBSITE_RELEASE');
      expect(release.output).toMatch(/street \(Straße und Hausnummer\)/);
      expect(release.output).toMatch(/email \(E-Mail-Adresse\)/);
    });

    it('Entwicklungs-Build mit Platzhaltern', () => {
      expect(development.ok).toBe(true);
      const warning = development.output
        .split('\n')
        .find((line) => line.includes('[WARN]') && line.includes('placeholders'));
      expect(warning).toMatch(/street \(Straße und Hausnummer\)/);
      expect(warning).toMatch(/email \(E-Mail-Adresse\)/);
    });
  });
});

describe('Angaben des Betreibers in src/site.ts', () => {
  it('are complete, so the website can be released', () => {
    expect(openPlaceholders(operator)).toEqual([]);
    const release = build(null, { WEBSITE_RELEASE: '1' });
    release.cleanup();
    expect(release.ok, release.output).toBe(true);
  });
});

describe('Keine Cookies, kein Tracking, keine fremden Server', () => {
  let result: Build;
  beforeAll(() => {
    result = build('foreign-host');
  });
  afterAll(() => result?.cleanup());

  it('refuses a build that loads a font from a foreign host or uses storage', () => {
    expect(result.ok).toBe(false);
    // The stylesheet in the HTML and the font in the CSS file
    expect(result.output).toContain('https://fonts.googleapis.com/css2?family=Inter&display=swap');
    expect(result.output).toContain('https://fonts.gstatic.com/s/inter/v13/inter.woff2');
    expect(result.output).toContain('localStorage');
    // Links, the canonical address and the alternates load nothing.
    expect(result.output).not.toContain('https://example.org/guide/');
    expect(result.output).not.toContain('https://darasani.app/sw/');
  });

  it('finds the foreign hosts and the storage in the built files', () => {
    const resources = foreignResources(result.outDir);
    expect(resources).toEqual(
      expect.arrayContaining([
        'en/index.html: https://fonts.googleapis.com/css2?family=Inter&display=swap',
        expect.stringMatching(
          /^_astro\/.+\.css: https:\/\/fonts\.gstatic\.com\/s\/inter\/v13\/inter\.woff2$/,
        ),
      ]),
    );
    expect(resources).toHaveLength(2);
    expect(storageApis(result.outDir)).toEqual([expect.stringMatching(/: localStorage$/)]);
  });

  it('finds no foreign host and no storage in the website (dist/)', () => {
    const dist = join(root, 'dist');
    expect(filesBelow(dist).length).toBeGreaterThan(10);
    expect(foreignResources(dist)).toEqual([]);
    expect(storageApis(dist)).toEqual([]);
  });
});
