import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const base = process.env.BASE_PATH || '/';
const site = process.env.SITE_URL || 'https://your-github-username.github.io';
const localeNeutralEntry = new URL(base.endsWith('/') ? base : `${base}/`, site).href;

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [sitemap({ filter: (page) => page !== localeNeutralEntry })],
});
