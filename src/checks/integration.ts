/**
 * Checks after every build of the website (website D3, D7, D8), with the functions of ./index.ts.
 * A failed check fails the build and names what is wrong; open points that do not block a build
 * are logged as warnings.
 */
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { operator } from '../site.ts';
import {
  listPlaceholders,
  missingTranslations,
  openPlaceholders,
  unreviewedTexts,
} from './index.ts';

/** A release build (WEBSITE_RELEASE=1) refuses open details of the operator (D7). */
const isRelease = () => process.env.WEBSITE_RELEASE === '1';

export function websiteChecks(): AstroIntegration {
  return {
    name: 'website-checks',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const problems: string[] = [];

        const missing = missingTranslations(dist);
        if (missing.length > 0) {
          problems.push(`Pages missing in the other language (website D3): ${missing.join(', ')}`);
        }

        const open = openPlaceholders(operator);
        if (open.length > 0) {
          if (isRelease()) {
            problems.push(
              `Release build (WEBSITE_RELEASE=1) refused: details of the operator are still placeholders in src/site.ts (D7): ${listPlaceholders(open)}`,
            );
          } else {
            logger.warn(
              `Operator details are still placeholders in src/site.ts (D7), a release build would fail: ${listPlaceholders(open)}`,
            );
          }
        }

        const unreviewed = unreviewedTexts();
        if (unreviewed.length > 0) {
          logger.warn(`Kiswahili texts not reviewed yet (D3): ${unreviewed.join(', ')}`);
        }

        if (problems.length > 0) throw new Error(problems.join('\n'));
      },
    },
  };
}
