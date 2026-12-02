import { defineConfig } from 'astro/config';
import shanYouMu from '@shan-you-mu/core/integration';
import site from './site.config.mjs';

export default defineConfig({
  site: `https://${site.domain}`,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [shanYouMu({ site })],
});
