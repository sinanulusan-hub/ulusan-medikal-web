// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.ulusanmedikal.com',
  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  image: { responsiveStyles: true },
  devToolbar: { enabled: false },
});
