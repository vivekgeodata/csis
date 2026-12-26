import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://c-sis.cusat.ac.in',
  output: 'static',
  integrations: [sitemap()],
  redirects: {
    '/about': '/our-story',
  },
  image: {
    responsiveStyles: true,
  },
});
