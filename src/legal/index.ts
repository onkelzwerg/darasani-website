/**
 * The legal texts (website D3, D7): Markdown per language in ./{de,en,sw}/, German authoritative.
 * `{{field}}` in a text stands for a detail of the operator from src/site.ts; an unknown field
 * fails the build, a placeholder is shown in square brackets.
 */
import type { MarkdownInstance } from 'astro';
import type { PageLang } from '../i18n.ts';
import { operator, show, type OperatorField } from '../site.ts';

export type LegalDoc = 'legal-notice' | 'privacy';

interface Front {
  title: string;
  description: string;
  /** Read by someone with the language as working language (D3); false for Kiswahili for now. */
  reviewed: boolean;
  /** "In short": the gist of the privacy policy, shown above it. */
  summary?: string;
}

const docs = import.meta.glob<MarkdownInstance<Front>>('./*/*.md', { eager: true });

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Replaces `{{field}}` with the escaped value of the operator. */
export function fillIn(html: string, file: string): string {
  return html.replace(/\{\{(\w+)\}\}/g, (_, field: string) => {
    if (!(field in operator)) throw new Error(`Unknown field {{${field}}} in ${file}`);
    return escapeHtml(show(operator[field as OperatorField]));
  });
}

/** Frontmatter and HTML of a legal text, with the details of the operator filled in. */
export async function legalText(
  lang: PageLang,
  doc: LegalDoc,
): Promise<{ front: Front; html: string }> {
  const file = `./${lang}/${doc}.md`;
  const md = docs[file];
  if (!md) throw new Error(`Missing legal text src/legal/${lang}/${doc}.md`);
  return { front: md.frontmatter, html: fillIn(await md.compiledContent(), file) };
}
