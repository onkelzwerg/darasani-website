// A site with a page only in English, built with the checks of the website (task 2.1).
import { defineConfig } from 'astro/config';
import { websiteChecks } from '../../../src/checks/integration.ts';

export default defineConfig({
  site: 'https://darasani.app',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [websiteChecks()],
});
