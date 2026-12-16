// A site that loads a font from a foreign host and uses storage in its script, built with the
// checks of the website (task 6.1). Stylesheets and scripts as files, as on the website.
import { defineConfig } from 'astro/config';
import { websiteChecks } from '../../../src/checks/integration.ts';

export default defineConfig({
  site: 'https://darasani.app',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  integrations: [websiteChecks()],
  vite: { build: { assetsInlineLimit: 0 } },
});
