import type { SiteFrame } from './types.ts';

const en = {
  reviewed: true,
  skipLink: 'Skip to content',
  homeLabel: 'darasani, start page',
  languageLabel: 'Language',
  header: {
    navLabel: 'Main',
    nav: {
      features: 'Features',
      roles: 'For your school',
      offline: 'Offline',
      privacy: 'Data protection',
      faq: 'FAQ',
    },
    contact: 'Contact us',
    menuOpen: 'Menu',
    menuClose: 'Close menu',
  },
  footer: {
    tagline: 'School management for Tanzania, in English and Kiswahili.',
    navLabel: 'Footer',
    contact: 'Contact',
    guide: 'User guide',
    legalNotice: 'Legal notice',
    privacy: 'Privacy policy',
  },
} satisfies SiteFrame;

export default en;
