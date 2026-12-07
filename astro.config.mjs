// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://iowaaieducation.com',
  integrations: [sitemap()],
  // Keep spaces before links that start on a new line in the source
  compressHTML: false,
});
