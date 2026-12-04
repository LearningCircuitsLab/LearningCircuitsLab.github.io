// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://learningcircuitslab.github.io',
  integrations: [sitemap()],
  // Keep links to the old Jekyll site working
  redirects: {
    '/people': '/team/',
    '/team/jules-santandreu': '/team/jule-santandreu/',
    '/res1': '/research/midbrain-instrumental-learning/',
    '/res2': '/research/',
    '/puc': '/research/',
    '/vacancies': '/join/',
    '/aboutwebsite': '/',
  },
});
