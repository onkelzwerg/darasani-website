/**
 * Checks after every build of the website (website D3, D7, D8), with the functions of ./index.ts.
 * A failed check fails the build and names what is wrong; open points that do not block a build
 * are logged as warnings.
 */
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { operator, type Value } from '../site.ts';
import {
  foreignResources,
  listPlaceholders,
  missingTranslations,
  openPlaceholders,
  storageApis,
  unreviewedTexts,
} from './index.ts';

/** A release build (WEBSITE_RELEASE=1) refuses open details of the operator (D7). */
const isRelease = () => process.env.WEBSITE_RELEASE === '1';

/** `details`: the details of the operator; only the tests pass others than those of src/site.ts. */
export function websiteChecks(details: Record<string, Value> = operator): AstroIntegration {
  /** Origin of the website (`site`): addresses there are not foreign. */
  let ownOrigin: string | undefined;
  return {
    name: 'website-checks',
    hooks: {
      'astro:config:done': ({ config }) => {
        ownOrigin = config.site ? new URL(config.site).origin : undefined;
      },
      'astro:build:done': ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const problems: string[] = [];

        const missing = missingTranslations(dist);
        if (missing.length > 0) {
          problems.push(`Pages missing in the other language (website D3): ${missing.join(', ')}`);
        }

        const foreign = foreignResources(dist, ownOrigin);
        if (foreign.length > 0) {
          problems.push(
            `Files from foreign hosts (website D8), load them from the own host instead:\n  ${foreign.join('\n  ')}`,
          );
        }

        const storage = storageApis(dist);
        if (storage.length > 0) {
          problems.push(
            `Cookies or storage in a script (website D8), the website stores nothing:\n  ${storage.join('\n  ')}`,
          );
        }

        const open = openPlaceholders(details);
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
