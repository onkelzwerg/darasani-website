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
type Six<T> = [T, T, T, T, T, T];
type Seven<T> = [T, T, T, T, T, T, T];

interface TitledText {
  title: string;
  text: string;
}

/**
 * Texts of the start page, section by section, in the order of PASTOR: problem, amplify, story and
 * solution, transformation, offer, response. Every claim must hold in the app as it is today; no
 * quotes or numbers of schools that do not exist, no claim about a registration under the PDPA.
 */
export interface HomeText {
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
  };
  /** Problem: what is hard today, as a numbered list. */
  problem: { eyebrow: string; title: string; lead: string; items: Six<TitledText> };
  /** Amplify: what happens when it stays that way. */
  amplify: { eyebrow: string; title: string; paragraphs: Three<string> };
  /** Story: where darasani comes from. */
  story: { eyebrow: string; title: string; paragraphs: Three<string> };
  /** Solution: fees, the three areas and offline. */
  fees: { eyebrow: string; title: string; text: string; points: Four<string> };
  /** Boarding, attendance, exams. */
  areas: Three<{ eyebrow: string; title: string; text: string }>;
  offline: { eyebrow: string; title: string; text: string; points: Three<TitledText> };
  /** Transformation: what changes for each person. */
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
  /** Offer: what a school gets. */
  offer: { eyebrow: string; title: string; items: Six<TitledText> };
  faq: {
    title: string;
    /** `contact`: text of a link to the contact page after the answer. */
    items: Seven<{ question: string; answer: string; contact?: string }>;
  };
  /** Response: the call to contact. */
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
