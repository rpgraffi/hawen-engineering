import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.hawen-engineering.com',
  trailingSlash: 'never',
  build: { format: 'file' },
});
