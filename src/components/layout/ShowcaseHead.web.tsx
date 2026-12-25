import Head from 'expo-router/head';
import { getHTMLTextDir, getLocaleLang } from 'intlayer';
import type { FC } from 'react';
import { useIntlayer, useLocale } from 'react-native-intlayer';

/**
 * Keeps the title, `lang` and `dir` in sync when the visitor switches locale.
 * The pre-rendered tags come from `generateMetadata` in each route.
 */
export const ShowcaseHead: FC = () => {
  const { metadata } = useIntlayer('showcase');
  const { locale } = useLocale();

  return (
    <Head>
      <html lang={getLocaleLang(locale)} dir={getHTMLTextDir(locale)} />
      <title>{metadata.title.value}</title>
    </Head>
  );
};
