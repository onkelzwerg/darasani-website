/**
 * Tests against the build output in dist/ (website D11). `test` depends on `build` in
 * turbo.json, so dist/ is fresh when they run.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const dist = join(import.meta.dirname, '..', 'dist');

describe('Gerüst', () => {
  it('builds a page for /en/ and /sw/', () => {
    expect(existsSync(join(dist, 'en', 'index.html'))).toBe(true);
    expect(existsSync(join(dist, 'sw', 'index.html'))).toBe(true);
  });
});
