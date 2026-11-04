import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const NOINDEX = ['/thanks/', '/speaking/one-pager/', '/bonus/'];

export default defineConfig({
  site: 'https://thehappinesschallenge.co.uk',
  trailingSlash: 'always',
  integrations: [
    sitemap({ filter: (page) => !NOINDEX.some((p) => page.includes(p)) }),
  ],
  build: { inlineStylesheets: 'auto' },
});
