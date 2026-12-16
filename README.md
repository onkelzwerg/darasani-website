# Public website (`@tsm/website`)

The public website of darasani in English (`/en/`) and Kiswahili (`/sw/`), with the legal notice
and privacy policy also in German (`/de/impressum/`, `/de/datenschutz/`, the authoritative
version). A static [Astro](https://astro.build) site: HTML, CSS, fonts, SVG and one script, no
cookies, no tracking, no files from other hosts (OpenSpec change `website`, design D2, D8).

The website is **self-contained** so it can move into a repository of its own: it uses no package
of the monorepo and no configuration outside this folder (`test/standalone.test.ts`).

## Commands

Run from this folder (or with `pnpm --filter @tsm/website <command>` from the root):

| Command          | What it does                                                          |
| ---------------- | --------------------------------------------------------------------- |
| `pnpm dev`       | Development server with reload                                        |
| `pnpm build`     | Static site into `dist/`, followed by the checks below                |
| `pnpm typecheck` | `astro sync` and TypeScript                                           |
| `pnpm test`      | Vitest against `dist/` and fixture builds (build first)               |
| `pnpm e2e`       | Playwright against `dist/`: desktop, phone at 320 px, iPhone (WebKit) |

Playwright needs its browsers once: `pnpm exec playwright install chromium webkit`. The tests
serve `dist/` with `e2e/static-server.ts` on port 4400, like a static host (slash redirect, 404
page). They run locally only, not in the CI of the monorepo (design D11).

## Checks during the build

`astro build` fails when

- a page exists in one language but not the other (D3);
- a page loads a file from another host, or a script uses cookies or browser storage (D8);
- `WEBSITE_RELEASE=1` is set and details of the operator in `src/site.ts` are still
  placeholders (D7).

It warns about placeholders in an ordinary build and lists texts nobody has reviewed yet (the
Kiswahili texts, `reviewed: false` in the legal texts). Links to the legal notice and privacy
policy on every page, hreflang and the authoritative German version are checked by `pnpm test`.

## Texts

| Where                       | What                                                             |
| --------------------------- | ---------------------------------------------------------------- |
| `src/content/{en,sw}.ts`    | Texts of the pages; both fulfil one type, a missing text fails   |
| `src/content/de.ts`         | Frame of the German legal texts                                  |
| `src/legal/{de,en,sw}/*.md` | Legal notice and privacy policy; `{{field}}` from `src/site.ts`  |
| `src/site.ts`               | Details of the operator, contact, reply time (placeholders)      |
| `src/app-text/texts.ts`     | Labels of the drawn app screens, a word-for-word copy of the app |

The labels of the drawn app screens are the texts of the app, copied from
`packages/i18n/locales/`. As long as the website lives in the monorepo,
`test/standalone.test.ts` compares the copy and the date and amount formats with the app and
fails when the app changes a text: copy the new wording into `src/app-text/texts.ts`.

## Release build

1. Fill in every detail of the operator in `src/site.ts` and have the legal texts reviewed.
2. Have the Kiswahili texts reviewed; set `reviewed: true` in `src/legal/sw/*.md`.
3. Set the final origin in `astro.config.ts` (`site`, provisionally `https://darasani.app`).
4. `WEBSITE_RELEASE=1 pnpm build`, then deliver `dist/`.

With `PUBLIC_CONTACT_ENDPOINT=<url>` at build time, the contact form posts to that address
instead of preparing an email (stage 2, D5). Without it, the form opens a prepared email.

## Delivery

`dist/` is a folder of static files for any web server:

- Pages are `<path>/index.html`; a request without the trailing slash should redirect to it
  (`/en/contact` → `/en/contact/`). Unknown paths get `404.html` with status 404.
- `/` is a short page that chooses the language from the browser and links to both.
- Files under `/_astro/` carry a hash in their name: `Cache-Control: public, max-age=31536000,
immutable`. HTML: `Cache-Control: no-cache`.
- The privacy policy states what the host logs and for how long (`hoster` and
  `logRetentionDays` in `src/site.ts`); configure the server to match.

Proposed headers (everything is served from the own host, no inline script or style; the
Content-Security-Policy is one line, wrapped here):

```
Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self';
  font-src 'self'; connect-src 'none'; form-action 'self'; base-uri 'none'; object-src 'none';
  frame-ancestors 'none'
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

With `PUBLIC_CONTACT_ENDPOINT` on another host, add that origin to `form-action`.

## Moving into a repository of its own

The code needs nothing from the monorepo. What the monorepo provides around it and has to come
along:

- `package.json`: rename the package if wanted; add `"packageManager"` and an `engines` entry
  for Node 26 (from `.nvmrc` of the monorepo). Run `pnpm install` for a lockfile of its own.
- Lint and format: copy `eslint.config.js` and `.prettierrc.json` from the root of the monorepo
  (or the parts that apply) and add `eslint`, `prettier` and their plugins as dev dependencies.
- `turbo.json` extends the root configuration (`"extends": ["//"]`); remove it, the scripts in
  `package.json` work without Turbo (`pnpm build && pnpm test` for the tests).
- `test/standalone.test.ts`: the comparison with `packages/i18n` skips itself outside the
  monorepo; the labels then stay as copied until someone updates them by hand.
- CI: a job with `pnpm install --frozen-lockfile`, `pnpm typecheck`, `pnpm build`, `pnpm test`
  and, with the browsers installed, `pnpm e2e`.
- In the monorepo afterwards: remove `apps/website/` and the line `apps/website/*` in
  `.github/scripts/ci-e2e-scope.sh`.
