import type { Frame } from './types.ts';

/** Frame of the German legal texts, the authoritative versions (website D3). */
const de = {
  reviewed: true,
  skipLink: 'Zum Inhalt',
  homeLabel: 'darasani, Startseite',
  languageLabel: 'Sprache',
  footer: {
    tagline: 'Schulverwaltung für Tansania, auf Englisch und Kiswahili.',
    navLabel: 'Fußbereich',
    legalNotice: 'Impressum',
    privacy: 'Datenschutzerklärung',
  },
  legalSummary: 'Kurz gesagt',
} satisfies Frame;

export default de;
