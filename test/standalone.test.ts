/**
 * The website is self-contained (website D2, D9), so it can move into a repository of its own:
 * no package of the monorepo, no configuration outside its folder. The texts of the drawn app
 * screens are a snapshot of packages/i18n; as long as the website lives in the monorepo, the
 * snapshot is compared with the app.
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import { filesBelow } from '../src/checks/index.ts';
import { root } from './fixture-build.ts';

const monorepoI18n = resolve(root, '..', '..', 'packages', 'i18n');
const inMonorepo = existsSync(join(monorepoI18n, 'locales'));

/** Every source and configuration file of the package that can import something. */
const codeFiles = () =>
  [
    ...['src', 'test', 'e2e'].flatMap((dir) =>
      filesBelow(join(root, dir)).map((file) => join(dir, file)),
    ),
    'astro.config.ts',
    'vitest.config.ts',
    'playwright.config.ts',
  ].filter((file) => /\.(ts|astro|mjs|js)$/.test(file));

describe('the website can move into a repository of its own', () => {
  it('depends on no package of the monorepo and names its own tools', () => {
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as Record<
      string,
      Record<string, string> | undefined
    >;
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    expect(Object.keys(deps).filter((name) => name.startsWith('@tsm/'))).toEqual([]);
    expect(Object.values(deps).filter((version) => version.startsWith('workspace:'))).toEqual([]);
    for (const tool of ['astro', 'typescript', 'vitest', '@playwright/test', '@types/node']) {
      expect(deps[tool], tool).toBeTruthy();
    }
  });

  it('has a TypeScript configuration of its own', () => {
    const tsconfig = readFileSync(join(root, 'tsconfig.json'), 'utf8');
    expect(tsconfig).not.toMatch(/"extends"/);
  });

  it('imports nothing from outside its folder', () => {
    const outside: string[] = [];
    for (const file of codeFiles()) {
      const text = readFileSync(join(root, file), 'utf8');
      for (const [, specifier] of text.matchAll(/(?:from|import\(?)\s*['"]([^'"]+)['"]/g)) {
        if (specifier!.startsWith('@tsm/')) outside.push(`${file}: ${specifier}`);
        if (specifier!.startsWith('.')) {
          const target = resolve(dirname(join(root, file)), specifier!);
          if (relative(root, target).startsWith('..')) outside.push(`${file}: ${specifier}`);
        }
      }
    }
    expect(codeFiles().length).toBeGreaterThan(30);
    expect(outside).toEqual([]);
  });
});

describe('the texts of the drawn app screens are those of the app', () => {
  it.skipIf(!inMonorepo)('match packages/i18n word for word', async () => {
    const { APP_TEXTS } = await import('../src/app-text/texts.ts');
    expect(Object.keys(APP_TEXTS).sort()).toEqual(['en', 'sw']);
    for (const [lang, namespaces] of Object.entries(APP_TEXTS)) {
      expect(Object.keys(namespaces).sort(), lang).toEqual([
        'attendance',
        'common',
        'finance',
        'register',
      ]);
      for (const [ns, snapshot] of Object.entries(namespaces)) {
        const app = JSON.parse(
          readFileSync(join(monorepoI18n, 'locales', lang, `${ns}.json`), 'utf8'),
        ) as Record<string, unknown>;
        /** Every leaf of the snapshot, with the value at the same path in the app. */
        const compare = (node: unknown, appNode: unknown, path: string) => {
          if (typeof node === 'string') {
            expect(appNode, `${lang}:${ns}:${path}`).toBe(node);
            return;
          }
          for (const [key, child] of Object.entries(node as Record<string, unknown>)) {
            const appChild = (appNode as Record<string, unknown> | undefined)?.[key];
            compare(child, appChild, path ? `${path}.${key}` : key);
          }
        };
        compare(snapshot, app, '');
      }
    }
  });

  it.skipIf(!inMonorepo)('formats dates and amounts as the app does', async () => {
    const own = await import('../src/app-text/formats.ts');
    const app = (await import(
      pathToFileURL(join(monorepoI18n, 'src', 'formats.ts')).href
    )) as typeof own;
    for (const date of ['2026-01-31', '2026-10-12', '2027-12-01']) {
      expect(own.formatDate(date)).toBe(app.formatDate(date));
    }
    for (const amount of [0, 950, 100_000, 1_250_000, 850_000]) {
      expect(own.formatTzs(amount)).toBe(app.formatTzs(amount));
    }
  });
});
