import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Ganti dengan domain asli setelah deploy
  site: 'https://rentalek.netlify.app',
  integrations: [sitemap()],
  compressHTML: true,
});
