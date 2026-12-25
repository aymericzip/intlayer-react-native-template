import { useLocalSearchParams } from 'expo-router';
import type { GenerateMetadataFunction } from 'expo-router/server';
import { defaultLocale, locales } from 'intlayer';
import type { FC } from 'react';
import { NotFound } from '../../components/layout/NotFound';
import { Showcase } from '../../components/layout/Showcase';
import {
  getNotFoundMetadata,
  getShowcaseMetadata,
} from '../../utils/pageMetadata';
import { toRouteLocale } from '../../utils/routeLocale';

/** English has no prefix: its page is `/`. */
const prefixedLocales = locales.filter((locale) => locale !== defaultLocale);

/** Pre-renders `/fr`, `/ja`, `/he-IL`… in the web build. */
export const generateStaticParams = (): { locale: string }[] =>
  prefixedLocales.map((locale) => ({ locale }));

/** SEO tags of the page, in the locale of the URL. */
export const generateMetadata: GenerateMetadataFunction = (
  _request,
  { locale: routeSegment }
) => {
  const locale = toRouteLocale(routeSegment);

  return locale === defaultLocale
    ? getNotFoundMetadata()
    : getShowcaseMetadata(locale);
};

/** The page in the locale of the URL, or a 404 for `/unknown`. */
const LocalizedShowcase: FC = () => {
  const { locale } = useLocalSearchParams<{ locale: string }>();
  const isKnownLocale = prefixedLocales.some(
    (prefixedLocale) => prefixedLocale === locale
  );

  return isKnownLocale ? <Showcase /> : <NotFound />;
};

export default LocalizedShowcase;
