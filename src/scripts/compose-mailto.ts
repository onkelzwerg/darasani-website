/**
 * The prepared email of the contact form (website D5): a pure function, so the encoding can be
 * tested without a browser.
 */
import type { Lang } from '../i18n.ts';

/** The fields of the contact form; `role` is the visible label of the chosen role. */
export interface ContactFields {
  name: string;
  role: string;
  school: string;
  phone: string;
  email: string;
  message: string;
}

/** `mailto:` address to `to` with subject and text in the language of the page. */
export function composeMailto(_fields: ContactFields, _lang: Lang, _to: string): string {
  throw new Error('composeMailto: not implemented yet');
}
