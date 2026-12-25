import type { Metadata } from 'expo-router/server';
import {
  defaultLocale,
  getIntlayer,
  getLocalizedUrl,
  type LocalesValues,
  localeMap,
} from 'intlayer';
import { SITE_URL } from './siteUrl';

/** Absolute URL of the page in a locale. */
const getPageUrl = (locale: LocalesValues): string =>
  getLocalizedUrl(`${SITE_URL}/`, locale);

/** Open Graph locale form: `en-GB` becomes `en_GB`. */
const toOpenGraphLocale = (locale: LocalesValues): string =>
  locale.replace('-', '_');

/**
 * Localized SEO tags of the pre-rendered page: title, description, canonical
 * URL, `hreflang` links and Open Graph.
 */
export const getShowcaseMetadata = (locale: LocalesValues): Metadata => {
  const { metadata, hero } = getIntlayer('showcase', locale);
  const { title } = metadata;
  const { description } = hero;
  const pageUrl = getPageUrl(locale);

  return {
    title,
    description,
    alternates: {
      canonical: pageUrl,
      languages: {
        ...Object.fromEntries(
          localeMap(({ locale: alternateLocale }) => [
            alternateLocale,
            getPageUrl(alternateLocale),
          ])
        ),
        'x-default': getPageUrl(defaultLocale),
      },
    },
    openGraph: {
      type: 'website',
      siteName: 'Intlayer',
      title,
      description,
      url: pageUrl,
      locale: toOpenGraphLocale(locale),
    },
    twitter: { card: 'summary' },
  };
};

/** Tags of the pre-rendered 404 page, kept out of search engines. */
export const getNotFoundMetadata = (): Metadata => ({
  title: getIntlayer('not-found', defaultLocale).title,
  robots: { index: false },
});
