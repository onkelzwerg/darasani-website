/**
 * The checks after the build (website D3, D7, D8), against small fixture sites under
 * test/fixtures/ that are built into temporary folders.
 */
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { unreviewedTexts } from '../src/checks/index.ts';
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
});
