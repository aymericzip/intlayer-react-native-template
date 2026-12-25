import { useLocalSearchParams } from 'expo-router';
import { defaultLocale, locales } from 'intlayer';
import type { FC } from 'react';
import { NotFound } from '../../components/layout/NotFound';
import { Showcase } from '../../components/layout/Showcase';

/** English has no prefix: its page is `/`. */
const prefixedLocales = locales.filter((locale) => locale !== defaultLocale);

/** Pre-renders `/fr`, `/ja`, `/he-IL`… in the web build. */
export const generateStaticParams = (): { locale: string }[] =>
  prefixedLocales.map((locale) => ({ locale }));

/** The page in the locale of the URL, or a 404 for `/unknown`. */
const LocalizedShowcase: FC = () => {
  const { locale } = useLocalSearchParams<{ locale: string }>();
  const isKnownLocale = prefixedLocales.some(
    (prefixedLocale) => prefixedLocale === locale
  );

  return isKnownLocale ? <Showcase /> : <NotFound />;
};

export default LocalizedShowcase;
