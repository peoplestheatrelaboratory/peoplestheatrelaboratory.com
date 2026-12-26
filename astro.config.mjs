// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import vercel from '@astrojs/vercel';
import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';

// Vercel provides environment variables directly. Local CLI builds need the
// same bypass token available while the adapter generates ISR configuration.
if (existsSync('.env.local')) loadEnvFile('.env.local');

const google = fontProviders.google();

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: vercel({ isr: { expiration: 300, bypassToken: process.env.ISR_BYPASS_TOKEN, exclude: [/^\/api\/.+/, '/404'] } }),
  site: 'https://peoplestheatrelaboratory.com',
  trailingSlash: 'always',
  build: {
    // /about -> /about/index.html, so URLs stay clean without a server
    format: 'directory',
    // the whole site's CSS is a few kB; inlining it costs less than the two
    // render-blocking round trips it replaces
    inlineStylesheets: 'always',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },

  /* Self-hosted fonts. Fetched at build time and served from our own
     origin: a stylesheet on fonts.googleapis.com blocked the first render for
     ~1.2s, and the couplet that opens the site is the LCP element. */
  fonts: [
    {
      provider: google,
      name: 'Fraunces',
      cssVariable: '--font-fraunces',
      weights: [400],
      styles: ['normal', 'italic'],
      // the soft-serif cut the design calls for
      variationSettings: "'SOFT' 50",
      fallbacks: ['Iowan Old Style', 'Georgia', 'serif'],
    },
    {
      provider: google,
      name: 'Newsreader',
      cssVariable: '--font-newsreader',
      weights: [300, 400],
      styles: ['normal', 'italic'],
      fallbacks: ['Georgia', 'Times New Roman', 'serif'],
    },
    {
      provider: google,
      name: 'Tiro Devanagari Hindi',
      cssVariable: '--font-tiro',
      weights: [400],
      styles: ['normal'],
      subsets: ['devanagari', 'latin'],
      fallbacks: ['Noto Serif Devanagari', 'Georgia', 'serif'],
    },
    {
      provider: google,
      name: 'Noto Sans Devanagari',
      cssVariable: '--font-devanagari',
      weights: [400],
      styles: ['normal'],
      subsets: ['devanagari', 'latin'],
      fallbacks: ['Nirmala UI', 'Kohinoor Devanagari', 'sans-serif'],
    },
    {
      provider: google,
      name: 'Courier Prime',
      cssVariable: '--font-courier-prime',
      weights: [400],
      styles: ['normal'],
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'monospace'],
    },
    {
      provider: google,
      name: 'Noto Sans Gujarati',
      cssVariable: '--font-gujarati',
      weights: [400],
      styles: ['normal'],
      subsets: ['gujarati', 'latin'],
      fallbacks: ['Nirmala UI', 'Shruti', 'Gujarati MT', 'sans-serif'],
    },
    {
      provider: google,
      name: 'Kalam',
      cssVariable: '--font-kalam',
      weights: [300, 400],
      styles: ['normal'],
      fallbacks: ['Bradley Hand', 'cursive'],
    },
  ],
});
