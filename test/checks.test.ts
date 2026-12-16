/**
 * The checks after the build (website D3, D7, D8), against small fixture sites under
 * test/fixtures/ that are built into temporary folders.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { openPlaceholders, unreviewedTexts } from '../src/checks/index.ts';
import { isPlaceholder, operator, placeholder } from '../src/site.ts';
import { build, type Build } from './fixture-build.ts';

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
    expect(openPlaceholders({ name: 'Darasani GmbH' })).toEqual([]);
  });

  describe('with the operator details of src/site.ts, where the address is still open', () => {
    let release: Build;
    let development: Build;
    beforeAll(() => {
      // Precondition of both scenarios: the address of the operator is a placeholder.
      expect(isPlaceholder(operator.street)).toBe(true);
      release = build(null, { WEBSITE_RELEASE: '1' });
      development = build(null, { WEBSITE_RELEASE: '' });
    });
    afterAll(() => {
      release.cleanup();
      development.cleanup();
    });

    it('Platzhalter verhindern die Freigabe', () => {
      expect(release.ok).toBe(false);
      expect(release.output).toContain('WEBSITE_RELEASE');
      expect(release.output).toMatch(/street \(Straße und Hausnummer\)/);
      expect(release.output).toMatch(/postcodeCity \(PLZ und Ort\)/);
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
