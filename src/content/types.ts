/**
 * Texts of the website (website D3). English and Kiswahili fulfil the same type, so a missing
 * text fails the typecheck. German exists only for the frame of the legal texts.
 */
import type { PageKey } from '../i18n.ts';

/** Title and description of one page, in the language of the page. */
export interface PageMeta {
  title: string;
  description: string;
}

/** Sections of the start page that the navigation links to. */
export type Anchor = 'features' | 'roles' | 'offline' | 'privacy' | 'faq';

/** Header, footer and the texts every page needs, in English, Kiswahili and German. */
export interface Frame {
  /** Read by a person with the language as working language (D3); false lists it after the build. */
  reviewed: boolean;
  skipLink: string;
  homeLabel: string;
  languageLabel: string;
  footer: {
    tagline: string;
    navLabel: string;
    legalNotice: string;
    privacy: string;
  };
  /** Heading of the summary above the privacy policy ("In short"). */
  legalSummary: string;
}

/** Fixed numbers of entries, so both languages have the same items. */
type Three<T> = [T, T, T];
type Four<T> = [T, T, T, T];
type Five<T> = [T, T, T, T, T];
type Six<T> = [T, T, T, T, T, T];

interface TitledText {
  title: string;
  text: string;
}

/** Texts of the start page (website D1, board 3 and 4), section by section. */
export interface HomeText {
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
  };
  /** "What we hear from schools": the six reasons as a numbered list. */
  reasons: { eyebrow: string; title: string; lead: string; items: Six<TitledText> };
  fees: { eyebrow: string; title: string; text: string; points: Three<string> };
  /** Attendance, exams, boarding. */
  areas: Three<{ eyebrow: string; title: string; text: string }>;
  offline: { eyebrow: string; title: string; text: string; points: Three<TitledText> };
  roles: {
    eyebrow: string;
    title: string;
    lead: string;
    /** `other`: the name of the role in the other language. */
    items: Six<{ role: string; other: string; text: string }>;
  };
  privacy: {
    eyebrow: string;
    title: string;
    lead: string;
    items: Four<{ strong: string; text: string }>;
  };
  start: { eyebrow: string; title: string; steps: Three<TitledText> };
  faq: {
    title: string;
    /** `contact`: text of a link to the contact page after the answer. */
    items: Five<{ question: string; answer: string; contact?: string }>;
  };
  cta: { title: string; primary: string; secondary: string };
  /** Example data and descriptions of the drawn app screens (D9); labels are the app's (src/app-text). */
  screens: {
    school: string;
    register: { label: string; stream: string };
    fees: { label: string };
  };
}

/** Texts of the contact page (website D5, board: contact). */
export interface ContactText {
  title: string;
  lead: string;
  details: {
    email: string;
    phone: string;
    whatsapp: string;
    /** "Write on WhatsApp": text of the WhatsApp link. */
    whatsappLink: string;
    reply: string;
    /** `days`: the number of working days from src/site.ts. */
    replyTime: (days: string) => string;
  };
  form: {
    /** Accessible name of the form. */
    label: string;
    name: string;
    role: string;
    roleNone: string;
    roles: Four<string>;
    school: string;
    phone: string;
    email: string;
    optional: string;
    message: string;
    consent: string;
    privacyLink: string;
    submit: string;
    /** Label of the hidden field against spam; only bots fill it. */
    honeypot: string;
  };
  errors: {
    name: string;
    school: string;
    phone: string;
    email: string;
    message: string;
    consent: string;
  };
  done: {
    title: string;
    /** Text before and after the link to the prepared email. */
    before: string;
    link: string;
    after: string;
  };
}

/** All texts of the website in English or Kiswahili; both files fulfil this type. */
export interface SiteText extends SiteFrame {
  /** Title and description of the legal texts come from their Markdown files (src/legal/). */
  meta: Record<Exclude<PageKey, 'legalNotice' | 'privacy'>, PageMeta>;
  /** Notice above a translated legal text: the German version is authoritative (D3). */
  legal: {
    before: string;
    /** Text of the link to the German version, per legal text. */
    legalNotice: string;
    privacy: string;
    after: string;
  };
  home: HomeText;
  contact: ContactText;
}

/** The frame of the pages in English and Kiswahili, with the main navigation. */
export interface SiteFrame extends Frame {
  header: {
    navLabel: string;
    nav: Record<Anchor, string>;
    contact: string;
    menuOpen: string;
    menuClose: string;
  };
  footer: Frame['footer'] & {
    contact: string;
    guide: string;
  };
}
