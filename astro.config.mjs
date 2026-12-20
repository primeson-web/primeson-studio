// @ts-check
import { defineConfig } from 'astro/config';

// Пока нет своего домена, сайт живёт на GitHub Pages по адресу с /primeson-studio/.
export default defineConfig({
  site: 'https://primeson-web.github.io',
  base: '/primeson-studio',
  trailingSlash: 'ignore',
});
