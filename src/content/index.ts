import type { Lang, PageLang } from '../i18n.ts';
import de from './de.ts';
import en from './en.ts';
import sw from './sw.ts';
import type { Frame, SiteText } from './types.ts';

/** Texts of the pages in English and Kiswahili (website D3). */
export const TEXTS: Record<Lang, SiteText> = { en, sw };
/** Frame (skip link, footer) of every page language, German included. */
export const FRAMES: Record<PageLang, Frame> = { en, sw, de };
