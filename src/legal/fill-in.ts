/** Puts the details of the operator (src/site.ts) into the HTML of a legal text (website D7). */
import { operator, show, type Value } from '../site.ts';

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Lines of a paragraph that name a detail that does not apply (`null`), and what they leave empty. */
function dropUnused(html: string, values: Record<string, Value>): string {
  const unused = (line: string) =>
    [...line.matchAll(/\{\{(\w+)\}\}/g)].some(([, field]) => values[field!] === null);
  return html
    .replace(/<p>([\s\S]*?)<\/p>/g, (paragraph, content: string) => {
      const lines = content.split(/<br\s*\/?>\s*/);
      const kept = lines.filter((line) => !unused(line));
      if (kept.length === lines.length) return paragraph;
      return kept.length > 0 ? `<p>${kept.join('<br>\n')}</p>` : '';
    })
    .replace(/<h2[^>]*>(?:(?!<\/h2>)[\s\S])*<\/h2>\s*(?=<h2|$)/g, '');
}

/** Replaces `{{field}}` with the escaped value of the operator. */
export function fillIn(
  html: string,
  file: string,
  values: Record<string, Value> = operator,
): string {
  return dropUnused(html, values).replace(/\{\{(\w+)\}\}/g, (_, field: string) => {
    if (!(field in values)) throw new Error(`Unknown field {{${field}}} in ${file}`);
    return escapeHtml(show(values[field]!));
  });
}
