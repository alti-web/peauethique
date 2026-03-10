// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://alti-web.github.io',
  base: '/peauethique',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [sitemap()]
});