/**
 * Root page (website D6): leads on to /sw/ when the browser prefers Kiswahili before English,
 * otherwise to /en/. Without the script the page shows a link to each language.
 */
import type { Lang } from '../i18n.ts';

/** The first of the preferred languages that is Kiswahili or English; English otherwise. */
export function preferredLang(languages: readonly string[]): Lang {
  for (const tag of languages) {
    const base = tag.toLowerCase().split('-')[0];
    if (base === 'sw' || base === 'en') return base;
  }
  return 'en';
}

export function initRoot(doc: Document, nav: Navigator, location: Location): void {
  if (!doc.querySelector('[data-language-choice]')) return;
  const languages = nav.languages.length > 0 ? nav.languages : [nav.language];
  location.replace(`/${preferredLang(languages)}/`);
}
