/**
 * Checks of the build output (website D3, D7, D8). Pure functions over the folder dist/, used by
 * the integration in ./integration.ts after every build and by the tests.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import de from '../content/de.ts';
import en from '../content/en.ts';
import sw from '../content/sw.ts';
import { isPlaceholder, type Value } from '../site.ts';

/** A value of the operator that is still a placeholder: its field and its label. */
export interface OpenPlaceholder {
  field: string;
  label: string;
}

/** The fields of `values` that are still placeholders, in their order (website D7). */
export function openPlaceholders(values: Record<string, Value>): OpenPlaceholder[] {
  return Object.entries(values).flatMap(([field, value]) =>
    isPlaceholder(value) ? [{ field, label: value.placeholder }] : [],
  );
}

/**
 * Addresses on foreign hosts that the built HTML and CSS would load (D8), as
 * `<file>: <address>`. Links, canonical addresses and alternates load nothing and are allowed.
 */
export function foreignResources(dist: string, ownOrigin?: string): string[] {
  const found: string[] = [];
  const isForeign = (address: string) => {
    if (!/^(https?:)?\/\//i.test(address)) return false;
    return !ownOrigin || new URL(address, ownOrigin).origin !== ownOrigin;
  };
  const add = (file: string, address: string) => {
    const entry = `${file}: ${address.trim()}`;
    if (isForeign(address.trim()) && !found.includes(entry)) found.push(entry);
  };
  const cssAddresses = (css: string) => [
    ...[...css.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)].map((m) => m[2]!),
    ...[...css.matchAll(/@import\s+(['"])([^'"]+)\1/g)].map((m) => m[2]!),
  ];

  for (const file of filesBelow(dist)) {
    const text = readFileSync(join(dist, file), 'utf8');
    if (file.endsWith('.css')) {
      for (const address of cssAddresses(text)) add(file, address);
    } else if (file.endsWith('.html')) {
      for (const [, tag, attrs = ''] of text.matchAll(/<([a-z][\w-]*)\b([^>]*)>/gi)) {
        const attr = (name: string) =>
          new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i')
            .exec(attrs)
            ?.slice(2)
            .join('');
        const rel = (attr('rel') ?? '').toLowerCase().split(/\s+/);
        const loadsNothing = rel.every((value) => value === 'canonical' || value === 'alternate');
        if (tag!.toLowerCase() === 'link' && !loadsNothing) add(file, attr('href') ?? '');
        for (const name of ['src', 'poster', 'data']) add(file, attr(name) ?? '');
        for (const candidate of (attr('srcset') ?? '').split(',')) {
          add(file, candidate.trim().split(/\s+/)[0] ?? '');
        }
        for (const address of cssAddresses(attr('style') ?? '')) add(file, address);
      }
      for (const [, css] of text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)) {
        for (const address of cssAddresses(css!)) add(file, address);
      }
    }
  }
  return found;
}

const STORAGE = /\b(localStorage|sessionStorage|indexedDB|cookieStore|document\.cookie)\b/g;

/** Uses of cookies or storage in the built scripts (D8), as `<file>: <API>`. */
export function storageApis(dist: string): string[] {
  const found = new Set<string>();
  for (const file of filesBelow(dist)) {
    const text = readFileSync(join(dist, file), 'utf8');
    const scripts = file.endsWith('.js')
      ? [text]
      : file.endsWith('.html')
        ? [...text.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]!)
        : [];
    for (const script of scripts) {
      for (const [api] of script.matchAll(STORAGE)) found.add(`${file}: ${api}`);
    }
  }
  return [...found];
}

/** "street (Straße und Hausnummer), email (E-Mail-Adresse)" for messages of the build. */
export const listPlaceholders = (open: OpenPlaceholder[]): string =>
  open.map(({ field, label }) => `${field} (${label})`).join(', ');

/** Every file below `dir`, as paths relative to `dir` with forward slashes. */
export function filesBelow(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const result: string[] = [];
  const walk = (current: string) => {
    for (const name of readdirSync(current)) {
      const path = join(current, name);
      if (statSync(path).isDirectory()) walk(path);
      else result.push(relative(dir, path).split(sep).join('/'));
    }
  };
  walk(dir);
  return result.sort();
}

/** Paths of the pages below one language folder, e.g. `/en/contact/`. */
function pagesOf(dist: string, lang: string): Set<string> {
  return new Set(
    filesBelow(join(dist, lang))
      .filter((file) => file === 'index.html' || file.endsWith('/index.html'))
      .map((file) => file.slice(0, -'index.html'.length)),
  );
}

/** Pages under /en/ without a page under /sw/ at the same path, and the other way round. */
export function missingTranslations(dist: string): string[] {
  const pages = { en: pagesOf(dist, 'en'), sw: pagesOf(dist, 'sw') };
  const missing: string[] = [];
  for (const [lang, other] of [
    ['sw', 'en'],
    ['en', 'sw'],
  ] as const) {
    for (const path of pages[other]) if (!pages[lang].has(path)) missing.push(`/${lang}/${path}`);
  }
  return missing.sort();
}

/** Files of the website with texts and whether someone has read them (D3). */
const TEXT_FILES: { file: string; reviewed: boolean }[] = [
  { file: 'src/content/en.ts', reviewed: en.reviewed },
  { file: 'src/content/sw.ts', reviewed: sw.reviewed },
  { file: 'src/content/de.ts', reviewed: de.reviewed },
];

/** The legal texts in src/legal/<lang>/*.md with `reviewed` from their frontmatter. */
function legalTextFiles(): { file: string; reviewed: boolean }[] {
  const legal = fileURLToPath(new URL('../legal/', import.meta.url));
  return filesBelow(legal)
    .filter((path) => path.endsWith('.md'))
    .map((path) => {
      const front = /^---\n([\s\S]*?)\n---/.exec(readFileSync(join(legal, path), 'utf8'))?.[1];
      return {
        file: `src/legal/${path}`,
        reviewed: !/^reviewed:\s*false\s*$/m.test(front ?? 'reviewed: false'),
      };
    });
}

/** Kiswahili texts nobody with Kiswahili as working language has read yet, as file paths. */
export function unreviewedTexts(): string[] {
  return [...TEXT_FILES, ...legalTextFiles()]
    .filter((text) => !text.reviewed)
    .map((text) => text.file);
}
