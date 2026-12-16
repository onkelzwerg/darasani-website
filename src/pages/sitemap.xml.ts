/**
 * sitemap.xml (website D6): every page in English and Kiswahili, the German legal texts, and for
 * each page its versions in the other languages.
 */
import type { APIRoute } from 'astro';
import {
  GERMAN_PATHS,
  LANGS,
  alternatesOf,
  pagePath,
  type PageKey,
  type PageLang,
} from '../i18n.ts';

const PAGES: PageKey[] = ['home', 'contact', 'legalNotice', 'privacy'];

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const entry = (path: string, alternates: Partial<Record<PageLang, string>>) => {
    const links = Object.entries(alternates).map(
      ([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${url(href)}"/>`,
    );
    if (alternates.en) {
      links.push(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${url(alternates.en)}"/>`,
      );
    }
    return `  <url>\n    <loc>${url(path)}</loc>\n${links.join('\n')}\n  </url>`;
  };

  const entries = PAGES.flatMap((page) => {
    const alternates = alternatesOf(page);
    const paths = LANGS.map((lang) => pagePath(lang, page));
    if (page === 'legalNotice' || page === 'privacy') paths.push(GERMAN_PATHS[page]);
    return paths.map((path) => entry(path, alternates));
  });

  const body =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    `${entries.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
};
