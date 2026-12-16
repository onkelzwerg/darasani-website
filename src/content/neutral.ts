/**
 * Texts of the two pages that belong to no language (website D6): the root page, which leads to
 * /en/ or /sw/, and the 404 page. Each text stands in its own language next to the other.
 */
import type { Lang } from '../i18n.ts';
import type { PageMeta } from './types.ts';

interface Choice {
  heading: string;
  link: string;
}

export const root: { meta: PageMeta; choices: Record<Lang, Choice> } = {
  meta: {
    title: 'darasani – Choose your language · Chagua lugha',
    description:
      'School management for Tanzania, in English and Kiswahili. Usimamizi wa shule kwa Tanzania, kwa Kiswahili na Kiingereza.',
  },
  choices: {
    en: { heading: 'School management for Tanzania', link: 'English' },
    sw: { heading: 'Usimamizi wa shule kwa Tanzania', link: 'Kiswahili' },
  },
};

export const notFound: { meta: PageMeta; choices: Record<Lang, Choice> } = {
  meta: {
    title: 'Page not found · Ukurasa haupatikani – darasani',
    description: 'This page does not exist. Ukurasa huu haupo.',
  },
  choices: {
    en: { heading: 'This page does not exist.', link: 'Go to the start page' },
    sw: { heading: 'Ukurasa huu haupo.', link: 'Nenda kwenye ukurasa wa mwanzo' },
  },
};
