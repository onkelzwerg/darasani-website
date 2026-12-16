/**
 * Builds a fixture site under test/fixtures/<name>/ into a temporary folder and returns the
 * result of the build with its output; `cleanup` removes the folder again.
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';

export const root = join(import.meta.dirname, '..');
const astro = join(root, 'node_modules', '.bin', 'astro');
/**
 * Temporary folders inside the package, not in the system's temp folder: Astro moves the built
 * assets with rename(), which fails across file systems (EXDEV).
 */
const scratch = join(root, 'node_modules', '.cache', 'website-builds');

export interface Build {
  ok: boolean;
  output: string;
  outDir: string;
  cleanup: () => void;
}

/** `fixture` is a folder under test/fixtures/, or null for the website itself. */
export function build(fixture: string | null, env: Record<string, string> = {}): Build {
  mkdirSync(scratch, { recursive: true });
  const outDir = mkdtempSync(join(scratch, 'build-'));
  const args = ['build', '--outDir', outDir];
  if (fixture) args.push('--root', join(root, 'test', 'fixtures', fixture));
  const run = spawnSync(astro, args, {
    cwd: root,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', ...env },
    encoding: 'utf8',
  });
  return {
    ok: run.status === 0,
    output: `${run.stdout}\n${run.stderr}`,
    outDir,
    cleanup: () => rmSync(outDir, { recursive: true, force: true }),
  };
}
