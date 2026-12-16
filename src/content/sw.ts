import type { SiteText } from './types.ts';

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
  meta: {
    home: {
      title: 'darasani – Usimamizi wa shule kwa Tanzania',
      description:
        'Wanafunzi, mahudhurio, ada, mitihani na bweni mahali pamoja, kwa Kiswahili na Kiingereza. Inafanya kazi kwenye simu ambazo shule tayari inazo, hata mtandao ukikatika.',
    },
    contact: {
      title: 'Mawasiliano – darasani',
      description:
        'Tueleze kuhusu shule yako. Tutakuonyesha darasani na kujibu maswali yako, kwa Kiswahili au Kiingereza.',
    },
    legalNotice: {
      title: 'Taarifa za kisheria – darasani',
      description: 'Nani anatoa tovuti hii, na jinsi ya kuwasiliana naye.',
    },
    privacy: {
      title: 'Sera ya faragha – darasani',
      description:
        'Jinsi tovuti hii inavyoshughulikia taarifa binafsi: hakuna vidakuzi, hakuna ufuatiliaji, hakuna kinachopakiwa kutoka seva nyingine.',
    },
  },
  home: {
    hero: {
      eyebrow: 'Usimamizi wa shule kwa Tanzania',
      title: 'Endesha shule yako kwa simu. Hata mtandao ukikatika.',
      lead: 'Wanafunzi, mahudhurio, ada, mitihani na bweni mahali pamoja, kwa Kiswahili na Kiingereza. Imejengwa pamoja na shule ya kwanza inayoitumia nchini Tanzania.',
      primary: 'Omba maonyesho',
      secondary: 'Ona inavyofanya kazi',
    },
  },
} satisfies SiteText;

export default sw;
