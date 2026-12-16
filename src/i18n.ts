/**
 * Languages and paths of the website (website D3, D6). Every page exists in English and Kiswahili
 * under the same path; the legal texts also in German, which is authoritative.
 */
export const LANGS = ['en', 'sw'] as const;
export type Lang = (typeof LANGS)[number];
/** Languages of a page, German only for the legal texts. */
export type PageLang = Lang | 'de';

export type PageKey = 'home' | 'contact' | 'legalNotice' | 'privacy';

const PATHS: Record<PageKey, string> = {
  home: '',
  contact: 'contact/',
  legalNotice: 'legal-notice/',
  privacy: 'privacy/',
};

/** German versions of the legal texts, the authoritative ones (D3). */
export const GERMAN_PATHS = {
  legalNotice: '/de/impressum/',
  privacy: '/de/datenschutz/',
} as const;

export const pagePath = (lang: Lang, page: PageKey): string => `/${lang}/${PATHS[page]}`;

/** Paths of a page in every language it exists in, for the language switch and hreflang. */
export function alternatesOf(page: PageKey): Partial<Record<PageLang, string>> {
  const alternates: Partial<Record<PageLang, string>> = {
    en: pagePath('en', page),
    sw: pagePath('sw', page),
  };
  if (page === 'legalNotice' || page === 'privacy') alternates.de = GERMAN_PATHS[page];
  return alternates;
}

/** `getStaticPaths` of every page under src/pages/[lang]/. */
export const langPaths = () => LANGS.map((lang) => ({ params: { lang } }));

export const isLang = (value: string | undefined): value is Lang =>
  (LANGS as readonly string[]).includes(value ?? '');

/** The user documentation, linked from the website (not embedded). */
export const DOCS_URL: Record<Lang, string> = {
  en: 'https://docs.darasani.app/en/',
  sw: 'https://docs.darasani.app/sw/',
};

/** Names of the languages in themselves, for the language switch. */
export const LANG_NAMES: Record<PageLang, string> = {
  en: 'English',
  sw: 'Kiswahili',
  de: 'Deutsch',
};

/** Short names of the languages, for the switch in the header. */
export const LANG_SHORT: Record<PageLang, string> = { en: 'EN', sw: 'SW', de: 'DE' };
