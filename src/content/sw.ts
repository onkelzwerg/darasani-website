import type { SiteFrame } from './types.ts';

const sw = {
  // Not yet read by a person with Kiswahili as working language (website D3).
  reviewed: false,
  skipLink: 'Ruka hadi maudhui',
  homeLabel: 'darasani, ukurasa wa mwanzo',
  languageLabel: 'Lugha',
  header: {
    navLabel: 'Kuu',
    nav: {
      features: 'Vipengele',
      roles: 'Kwa shule yako',
      offline: 'Bila mtandao',
      privacy: 'Ulinzi wa taarifa',
      faq: 'Maswali',
    },
    contact: 'Wasiliana nasi',
    menuOpen: 'Menyu',
    menuClose: 'Funga menyu',
  },
  footer: {
    tagline: 'Usimamizi wa shule kwa Tanzania, kwa Kiswahili na Kiingereza.',
    navLabel: 'Chini',
    contact: 'Mawasiliano',
    guide: 'Mwongozo wa mtumiaji',
    legalNotice: 'Taarifa za kisheria',
    privacy: 'Sera ya faragha',
  },
} satisfies SiteFrame;

export default sw;
