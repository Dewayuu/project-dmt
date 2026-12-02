import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Ganti dengan domain asli setelah deploy
  site: 'https://rentalek.example.com',
  integrations: [sitemap()],
  compressHTML: true,
});
