/**
 * Public origin of the web app, for the absolute URLs of the SEO metadata and
 * the sitemap. Set `EXPO_PUBLIC_SITE_URL` when you build for the web.
 */
export const SITE_URL: string = (
  process.env.EXPO_PUBLIC_SITE_URL ?? 'http://localhost:8081'
).replace(/\/$/, '');
