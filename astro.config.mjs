import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.tuosenapparel.com',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
  },
});
