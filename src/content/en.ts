import type { SiteText } from './types.ts';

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
  meta: {
    home: {
      title: 'darasani – School management for Tanzania',
      description:
        'Students, attendance, fees, exams and boarding in one place, in English and Kiswahili. Works on the phones a school already has, even when the network is down.',
    },
    contact: {
      title: 'Contact – darasani',
      description:
        'Tell us about your school. We show you darasani and answer your questions, in English or Kiswahili.',
    },
    legalNotice: {
      title: 'Legal notice – darasani',
      description: 'Who provides this website, and how to reach them.',
    },
    privacy: {
      title: 'Privacy policy – darasani',
      description:
        'How this website handles personal data: no cookies, no tracking, nothing loaded from other servers.',
    },
  },
  home: {
    hero: {
      eyebrow: 'School management for Tanzania',
      title: 'Run your school from a phone. Even when the network is down.',
      lead: 'Students, attendance, fees, exams and boarding in one place, in English and Kiswahili. Built together with a pilot school in Tanzania.',
      primary: 'Book a demo',
      secondary: 'See what it does',
    },
  },
} satisfies SiteText;

export default en;
