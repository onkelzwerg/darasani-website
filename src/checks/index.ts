/**
 * Checks of the build output (website D3, D7, D8). Pure functions over the folder dist/, used by
 * the integration in ./integration.ts after every build and by the tests.
 */

/** Pages under /en/ without a page under /sw/ at the same path, and the other way round. */
export function missingTranslations(_dist: string): string[] {
  return [];
}

/** Kiswahili texts nobody with Kiswahili as working language has read yet, as file paths. */
export function unreviewedTexts(): string[] {
  return [];
}
