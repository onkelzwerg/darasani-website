/**
 * The Tanzanian display formats of the app (spec localization, website D9), copied from
 * packages/i18n/src/formats.ts so the website needs no package of the monorepo;
 * test/standalone.test.ts compares them with the app while both live in one repository.
 */

/** `DD/MM/YYYY` of a calendar date `YYYY-MM-DD`. */
export function formatDate(date: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) throw new RangeError(`Invalid calendar date: ${date}`);
  return `${match[3]}/${match[2]}/${match[1]}`;
}

const groupedInteger = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

/** `TZS 1,250,000`: whole shillings with thousands separators. */
export function formatTzs(amount: number): string {
  return `TZS ${groupedInteger.format(amount)}`;
}
