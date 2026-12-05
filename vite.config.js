import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// The site URL is used for Open Graph / canonical / structured data.
// On Vercel it is picked up automatically; for a custom domain set VITE_SITE_URL.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const host = env.VITE_SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL || '';
  const siteUrl = host
    ? (host.startsWith('http') ? host : `https://${host}`).replace(/\/$/, '')
    : '';

  return {
    plugins: [
      react(),
      {
        name: 'inject-site-url',
        transformIndexHtml: (html) => html.split('__SITE_URL__').join(siteUrl),
      },
    ],
  };
});
