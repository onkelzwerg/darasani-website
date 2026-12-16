// The public website of darasani (website D2): static HTML, CSS, fonts and one script file.
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Styles as files of their own, so a strict CSP (style-src 'self') is possible (D2).
    inlineStylesheets: 'never',
  },
  vite: {
    // Scripts and fonts as files of their own, never inlined (script-src 'self', D2).
    build: { assetsInlineLimit: 0 },
  },
});
