import { defineConfig } from 'astro/config';

// Static output only. Every stylesheet and script is emitted as a file so the
// Content-Security-Policy in vercel.json can stay at 'self' with no inline code.
export default defineConfig({
  site: 'https://projecthoard.com',
  build: {
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
