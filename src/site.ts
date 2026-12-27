/**
 * Details of the operator of the website, in one place (website D7). Values that are not known
 * yet are marked with `placeholder('…')`: the page shows them in square brackets, the build lists
 * them as a warning, and a release build (WEBSITE_RELEASE=1) fails until none is left.
 */

/** A value of the operator that is not known yet. */
export interface Placeholder {
  readonly placeholder: string;
}

/** `null`: the detail does not apply, e.g. no register entry; the legal texts leave it out. */
export type Value = string | Placeholder | null;

export const placeholder = (label: string): Placeholder => ({ placeholder: label });

export const isPlaceholder = (value: Value): value is Placeholder =>
  typeof value === 'object' && value !== null;

/** The value as shown on the page: a placeholder in square brackets, nothing for `null`. */
export const show = (value: Value): string =>
  isPlaceholder(value) ? `[${value.placeholder}]` : (value ?? '');

export const operator = {
  name: 'Timo Barske',
  /** e.g. „Einzelunternehmen“ or „e. V.“; null for a private person */
  legalForm: null,
  /** Only for companies and associations; null for a person */
  representedBy: null,
  street: 'Josef-Obenhin-Str. 4',
  postcodeCity: '80634 München',
  country: 'Deutschland / Germany / Ujerumani',
  email: 'hello@darasani.app',
  /** International format, e.g. +255 754 123 456 */
  phone: '+49 1577 9619995',
  /** null without an entry */
  register: null,
  /** null without a VAT ID; never the tax number */
  vatId: null,
  /** Responsible for the content according to § 18 (2) MStV; null without editorial content */
  responsible: null,
  /** The privacy policy names Cloudflare by name for the transfer to the USA: change it there too. */
  hoster: 'Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA',
} satisfies Record<string, Value>;

export type OperatorField = keyof typeof operator;

/** Name of the operator for the footer. */
export const operatorName = (): string => show(operator.name);

/** Text and address of a contact link; a placeholder stays visible in both. */
export interface ContactLink {
  text: string;
  href: string;
}

/** Email and phone of the operator as links (D5); they work without JavaScript. */
export const contactLinks = (): Record<'email' | 'phone', ContactLink> => ({
  email: { text: show(operator.email), href: `mailto:${show(operator.email)}` },
  phone: {
    text: show(operator.phone),
    href: `tel:${show(operator.phone).replace(/[ ()/-]/g, '')}`,
  },
});
