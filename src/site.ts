/**
 * Details of the operator of the website, in one place (website D7). Values that are not known
 * yet are marked with `placeholder('…')`: the page shows them in square brackets, the build lists
 * them as a warning, and a release build (WEBSITE_RELEASE=1) fails until none is left.
 */

/** A value of the operator that is not known yet. */
export interface Placeholder {
  readonly placeholder: string;
}

export type Value = string | Placeholder;

export const placeholder = (label: string): Placeholder => ({ placeholder: label });

export const isPlaceholder = (value: Value): value is Placeholder => typeof value !== 'string';

/** The value as shown on the page: a placeholder in square brackets. */
export const show = (value: Value): string =>
  isPlaceholder(value) ? `[${value.placeholder}]` : value;

export const operator = {
  name: placeholder('Name oder Firma'),
  legalForm: placeholder('Rechtsform'),
  representedBy: placeholder('Vertretungsberechtigte Person'),
  street: placeholder('Straße und Hausnummer'),
  postcodeCity: placeholder('PLZ und Ort'),
  country: 'Deutschland / Germany / Ujerumani',
  email: placeholder('E-Mail-Adresse'),
  /** International format, e.g. +255 754 123 456 */
  phone: placeholder('Telefonnummer'),
  /** Digits only with country code, for https://wa.me/<number> */
  whatsapp: placeholder('WhatsApp-Nummer'),
  /** Working days until the operator answers a request, as a number */
  replyDays: placeholder('Antwortzeit in Werktagen'),
  register: placeholder('Registergericht und Registernummer, falls vorhanden'),
  vatId: placeholder('USt-IdNr., falls vorhanden'),
  /** Responsible for the content according to § 18 (2) MStV */
  responsible: placeholder('Verantwortlich nach § 18 Abs. 2 MStV, Name und Anschrift'),
  /** The privacy policy names Cloudflare by name for the transfer to the USA: change it there too. */
  hoster: 'Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA',
  /** Days the hoster keeps the server logs, as a number */
  logRetentionDays: placeholder('Speicherdauer der Server-Logs in Tagen'),
} satisfies Record<string, Value>;

export type OperatorField = keyof typeof operator;

/** Name of the operator for the footer. */
export const operatorName = (): string => show(operator.name);

/** Text and address of a contact link; a placeholder stays visible in both. */
export interface ContactLink {
  text: string;
  href: string;
}

const digits = (value: Value, keepPlus: boolean): string =>
  isPlaceholder(value) ? show(value) : value.replace(keepPlus ? /[^+\d]/g : /\D/g, '');

/** Email, phone and WhatsApp of the operator as links (D5); they work without JavaScript. */
export const contactLinks = (): Record<'email' | 'phone' | 'whatsapp', ContactLink> => ({
  email: { text: show(operator.email), href: `mailto:${show(operator.email)}` },
  phone: { text: show(operator.phone), href: `tel:${digits(operator.phone, true)}` },
  whatsapp: {
    text: show(operator.whatsapp),
    href: `https://wa.me/${digits(operator.whatsapp, false)}`,
  },
});
