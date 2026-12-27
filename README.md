# Public website of darasani

The public website of darasani in English (`/en/`) and Kiswahili (`/sw/`), with the legal notice
and privacy policy also in German (`/de/impressum/`, `/de/datenschutz/`, the authoritative
version). A static [Astro](https://astro.build) site: HTML, CSS, fonts, SVG and one script, no
cookies, no tracking, no files from other hosts.

The website was built in the darasani monorepo (OpenSpec change `website`; the design decisions
D1–D11 referred to below are in its `design.md`) and moved into this repository of its own with
its history.

## Commands

Node 26 (`.nvmrc`) and pnpm (`packageManager` in `package.json`, e.g. via `corepack enable`).
Run `pnpm install` once.

| Command          | What it does                                                          |
| ---------------- | --------------------------------------------------------------------- |
| `pnpm dev`       | Development server with reload                                        |
| `pnpm build`     | Static site into `dist/`, followed by the checks below                |
| `pnpm typecheck` | `astro sync` and TypeScript                                           |
| `pnpm lint`      | ESLint                                                                |
| `pnpm format`    | Prettier (`pnpm format:check` only checks)                            |
| `pnpm test`      | Vitest against `dist/` and fixture builds (build first)               |
| `pnpm check`     | All of the above in order: typecheck, lint, format, build, test       |
| `pnpm e2e`       | Playwright against `dist/`: desktop, phone at 320 px, iPhone (WebKit) |

Playwright needs its browsers once: `pnpm exec playwright install chromium webkit`. The tests
serve `dist/` with `e2e/static-server.ts` on port 4400, like a static host (slash redirect, 404
page). The CI (`.github/workflows/ci.yml`) runs `pnpm check` and `pnpm e2e` on every pull request
and on `main`.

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
`packages/i18n/locales/` of the darasani monorepo. Outside the monorepo nothing compares them any
more (`test/standalone.test.ts` skips that comparison): when the app changes a text shown on the
drawn screens, copy the new wording into `src/app-text/texts.ts` by hand.

The start page follows PASTOR: problem, amplify, story and solution, transformation, offer, response
(`HomeText` in `src/content/types.ts`). It claims only what the app does today. It does not mention
the Personal Data Protection Act or a registration with the PDPC until the registration exists, and
it carries no testimonials until a school has given one.

## Release build

1. Fill in every detail of the operator in `src/site.ts` and have the legal texts reviewed. A detail
   that does not apply (no register entry, no VAT ID) is `null`: its line and an empty heading
   disappear from the legal texts.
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
immutable`. HTML: `Cache-Control: no-cache` or an equivalent.
- The security headers (a strict Content-Security-Policy, everything from the own host, no inline
  script or style) are in [`public/_headers`](public/_headers), in Cloudflare's format. Another
  server needs the same headers. With `PUBLIC_CONTACT_ENDPOINT` on another host, add that origin
  to `form-action`.
- The privacy policy states what the host logs (`hoster` in `src/site.ts`) and that we keep no log
  files of our own; configure the server to match.

`e2e/static-server.ts` serves `dist/` this way, with the headers of `_headers`, so the end-to-end
tests run under the real Content-Security-Policy.

## Cloudflare

The website runs on Cloudflare as a Worker with static files only (`wrangler.jsonc`, no code of
its own). On the Free plan, requests for static files cost nothing.

1. The zone `darasani.app` is in the Cloudflare account (as for the sandbox, see `infra/README.md`
   of the monorepo). `darasani.app` itself must have no DNS record yet; `*.sandbox` stays as it
   is: **DNS only** (grey cloud). Cloudflare's free certificate covers only one level
   (`*.darasani.app`), not `upendo.sandbox.darasani.app`; Caddy on the server holds that one.
2. Workers & Pages → Create → Import a repository → this repository. Build command `pnpm build`,
   deploy command `npx wrangler deploy` (the default). If the build uses an older Node than
   `.nvmrc`, set the variable `NODE_VERSION=26`. For the release build also
   `WEBSITE_RELEASE=1`.
3. The first deployment creates the custom domain `darasani.app` with DNS record and certificate
   (`routes` in `wrangler.jsonc`). There is no `*.workers.dev` address (`workers_dev: false`).
   For `www.darasani.app`, add a redirect rule to `https://darasani.app`.
4. In the zone, leave off everything that changes the pages or sets cookies, or the promises of
   the privacy policy no longer hold and the Content-Security-Policy blocks what is injected:
   Web Analytics, Zaraz, Rocket Loader, Email Address Obfuscation (Scrape Shield), Bot Fight Mode
   (sets the cookie `__cf_bm`).
5. Accept Cloudflare's data processing addendum in the account. Leave Logpush and Workers logs off:
   the privacy policy says that we keep no log files of our own.

For a demo that should not be public yet (the legal and the Kiswahili texts have not been reviewed yet), put
Cloudflare Access in front of `darasani.app` (Zero Trust → Access → Applications; free for up to
50 users), so only invited addresses see the website.

## Origin

Moved out of `apps/website/` of the darasani monorepo with `git subtree split`, so the history of
the website came along. What the monorepo provided around it is now here: `.nvmrc`,
`packageManager` and `engines` in `package.json`, `pnpm-workspace.yaml` (install scripts allowed
for esbuild), the parts of `eslint.config.js` and `.prettierrc.json` that apply to the website,
`.gitignore` and a CI of its own. `turbo.json` is gone; `pnpm check` runs the steps in order.
