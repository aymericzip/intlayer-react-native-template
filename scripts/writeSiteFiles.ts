/**
 * Adds `sitemap.xml`, `robots.txt` and `404.html`, which static hosts serve for
 * a missing URL, to the web build (`dist`). Runs after `expo export`.
 */
import { copyFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { generateSitemap } from 'intlayer';
import { SITE_URL } from '../src/utils/siteUrl.ts';

const webDirectory = join(import.meta.dirname, '..', 'dist');

await writeFile(
  join(webDirectory, 'sitemap.xml'),
  generateSitemap([{ path: '/', changefreq: 'monthly', priority: 1 }], {
    siteUrl: SITE_URL,
    entryPerLocale: true,
  })
);
await writeFile(
  join(webDirectory, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
);

// The page of an unknown locale is the 404 page too. Expo leaves the title and
// `noindex` of `generateMetadata` out of `+not-found.html`
await copyFile(
  join(webDirectory, '[locale].html'),
  join(webDirectory, '404.html')
);

console.info('Wrote sitemap.xml, robots.txt and 404.html');
