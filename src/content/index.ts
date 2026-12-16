import type { Lang, PageLang } from '../i18n.ts';
import de from './de.ts';
import en from './en.ts';
import sw from './sw.ts';
import type { Frame, SiteFrame } from './types.ts';

export const TEXTS: Record<Lang, SiteFrame> = { en, sw };
export const FRAMES: Record<PageLang, Frame> = { en, sw, de };
