import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['test/**/*.test.ts'],
    // Some tests build fixture sites with Astro.
    hookTimeout: 120_000,
    testTimeout: 120_000,
  },
});
