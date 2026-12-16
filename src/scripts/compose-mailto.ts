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

/** Subject and field names of the email, in the language of the page. */
const MAIL_TEXT: Record<
  Lang,
  { subject: (school: string) => string; labels: Record<keyof ContactFields, string> }
> = {
  en: {
    subject: (school) => `darasani: enquiry from ${school}`,
    labels: {
      name: 'Name',
      role: 'Role',
      school: 'School or organisation',
      phone: 'Phone or WhatsApp',
      email: 'Email',
      message: 'Message',
    },
  },
  sw: {
    subject: (school) => `darasani: ombi kutoka ${school}`,
    labels: {
      name: 'Jina',
      role: 'Nafasi',
      school: 'Shule au taasisi',
      phone: 'Simu au WhatsApp',
      email: 'Barua pepe',
      message: 'Ujumbe',
    },
  },
};

/** Line breaks as CRLF, as RFC 6068 asks for in the text of a mailto address. */
const crlf = (text: string) => text.replace(/\r?\n/g, '\r\n');

/** `mailto:` address to `to` with subject and text in the language of the page. */
export function composeMailto(fields: ContactFields, lang: Lang, to: string): string {
  const text = MAIL_TEXT[lang];
  const value = (key: keyof ContactFields) => fields[key].trim();
  const lines = (['name', 'role', 'school', 'phone', 'email'] as const)
    .filter((key) => value(key) !== '')
    .map((key) => `${text.labels[key]}: ${value(key)}`);
  const body = crlf([...lines, '', `${text.labels.message}:`, value('message')].join('\n'));
  const subject = text.subject(value('school').replace(/\s+/g, ' '));
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
