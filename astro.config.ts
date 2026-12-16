// The public website of darasani (website D2): static HTML, CSS, fonts and one script file.
import { defineConfig } from 'astro/config';
import { websiteChecks } from './src/checks/integration.ts';

export default defineConfig({
  // Provisional origin for canonical, hreflang and the sitemap until the domain is decided
  // (design.md, open questions); the build output itself has no absolute links to it.
  site: 'https://darasani.app',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Styles as files of their own, so a strict CSP (style-src 'self') is possible (D2).
    inlineStylesheets: 'never',
  },
  integrations: [websiteChecks()],
  vite: {
    // Scripts and fonts as files of their own, never inlined (script-src 'self', D2).
    build: { assetsInlineLimit: 0 },
  },
});
