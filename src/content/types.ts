/**
 * Texts of the website (website D3). English and Kiswahili fulfil the same type, so a missing
 * text fails the typecheck. German exists only for the frame of the legal texts.
 */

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
