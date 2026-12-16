/**
 * Labels of the drawn app screens (website D9): the texts of the app from @tsm/i18n, so they are
 * the same as in the app in both languages. A key that does not exist fails the build.
 */
import { formatDate, formatTzs, resources, type Namespace } from '@tsm/i18n';
import { IntlMessageFormat } from 'intl-messageformat';
import type { Lang } from './i18n.ts';

export { formatDate, formatTzs };

/** The text of `key` (dotted path) in namespace `ns`, formatted with `values` (ICU). */
export function appText(
  lang: Lang,
  ns: Namespace,
  key: string,
  values?: Record<string, string | number>,
): string {
  let node: unknown = resources[lang][ns];
  for (const part of key.split('.')) {
    node = node && typeof node === 'object' ? (node as Record<string, unknown>)[part] : undefined;
  }
  if (typeof node !== 'string') throw new Error(`No app text ${lang}:${ns}:${key}`);
  return values ? String(new IntlMessageFormat(node, lang).format(values)) : node;
}

/** Name of the weekday of a calendar date (YYYY-MM-DD) in the language of the page. */
export function weekday(lang: Lang, date: string): string {
  return new Intl.DateTimeFormat(lang === 'sw' ? 'sw-TZ' : 'en-GB', {
    weekday: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${date}T12:00:00Z`));
}
