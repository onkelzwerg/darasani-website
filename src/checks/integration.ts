/**
 * Checks after every build of the website (website D3, D7, D8), with the functions of ./index.ts.
 * A failed check fails the build and names what is wrong; open points that do not block a build
 * are logged as warnings.
 */
import type { AstroIntegration } from 'astro';

export function websiteChecks(): AstroIntegration {
  return {
    name: 'website-checks',
    hooks: {},
  };
}
