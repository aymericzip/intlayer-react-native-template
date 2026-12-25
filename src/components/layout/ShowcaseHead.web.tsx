import Head from 'expo-router/head';
import {
  defaultLocale,
  getHTMLTextDir,
  getLocaleLang,
  getLocalizedUrl,
  type LocalesValues,
  localeMap,
} from 'intlayer';
import type { FC } from 'react';
import { useIntlayer, useLocale } from 'react-native-intlayer';
import { SITE_URL } from '../../utils/siteUrl';

/** Absolute URL of the page in a locale. */
const getPageUrl = (locale: LocalesValues): string =>
  getLocalizedUrl(`${SITE_URL}/`, locale);

/** Open Graph locale form: `en-GB` becomes `en_GB`. */
const toOpenGraphLocale = (locale: LocalesValues): string =>
  locale.replace('-', '_');

/**
 * Localized `<head>` of the page, pre-rendered and kept in sync: `lang` and
 * `dir`, title, description, canonical URL, `hreflang` links and Open Graph.
 */
export const ShowcaseHead: FC = () => {
  const { metadata, hero } = useIntlayer('showcase');
  const { locale } = useLocale();
  const title = metadata.title.value;
  const description = hero.description.value;
  const pageUrl = getPageUrl(locale);

  return (
    <Head>
      <html lang={getLocaleLang(locale)} dir={getHTMLTextDir(locale)} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={pageUrl} />
      {localeMap(({ locale: alternateLocale }) => (
        <link
          key={alternateLocale}
          rel="alternate"
          hrefLang={alternateLocale}
          href={getPageUrl(alternateLocale)}
        />
      ))}
      <link
        rel="alternate"
        hrefLang="x-default"
        href={getPageUrl(defaultLocale)}
      />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Intlayer" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:locale" content={toOpenGraphLocale(locale)} />
      <meta name="twitter:card" content="summary" />
    </Head>
  );
};
