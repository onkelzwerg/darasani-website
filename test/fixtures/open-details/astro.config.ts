// A site whose operator has not given every detail yet, built with the checks of the website (D7).
import { defineConfig } from 'astro/config';
import { websiteChecks } from '../../../src/checks/integration.ts';
import { placeholder } from '../../../src/site.ts';

export default defineConfig({
  site: 'https://darasani.app',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    websiteChecks({
      name: 'Neema Joseph',
      street: placeholder('Straße und Hausnummer'),
      email: placeholder('E-Mail-Adresse'),
      register: null,
    }),
  ],
});
