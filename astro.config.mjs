// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://pi.xiaoyunyuan.net',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  redirects: {
    '/lab': 'https://xiaoyunyuan.net/',
    '/about': '/',
  },
});
