import { Link } from 'expo-router';
import Head from 'expo-router/head';
import { getHTMLTextDir, getLocaleLang, getLocalizedUrl } from 'intlayer';
import type { FC } from 'react';
import { Platform, View } from 'react-native';
import { useIntlayer, useLocale } from 'react-native-intlayer';
import { createStyles } from '../../theme/createStyles';
import { Heading } from '../ui/Heading';
import { PressableBox } from '../ui/PressableBox';
import { Text } from '../ui/Text';
import { Header } from './Header';

const useStyles = createStyles((colors) => ({
  page: { flex: 1, backgroundColor: colors.background },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    padding: 24,
  },
  centered: { textAlign: 'center' },
  link: {
    justifyContent: 'center',
    height: 44,
    marginTop: 16,
    paddingHorizontal: 20,
    borderRadius: 22,
    backgroundColor: colors.foreground,
  },
}));

/** Page of an unknown URL or deep link. */
export const NotFound: FC = () => {
  const styles = useStyles();
  const { title, description, backHome } = useIntlayer('not-found');
  const { locale } = useLocale();
  // On iOS and Android, the only route is `/`
  const homePath = Platform.OS === 'web' ? getLocalizedUrl('/', locale) : '/';

  return (
    <View style={styles.page}>
      {Platform.OS === 'web' && (
        <Head>
          <html lang={getLocaleLang(locale)} dir={getHTMLTextDir(locale)} />
          <title>{title.value}</title>
          <meta name="robots" content="noindex" />
        </Head>
      )}
      <Header />
      <View role="main" style={styles.content}>
        <Text size="xs" mono color="neutral">
          404
        </Text>
        <Heading level={1} size="4xl" style={styles.centered}>
          {title}
        </Heading>
        <Text size="base" color="neutral" style={styles.centered}>
          {description}
        </Text>
        <Link href={homePath as '/'} asChild>
          <PressableBox role="link" style={styles.link}>
            <Text weight="medium" color="background">
              {backHome}
            </Text>
          </PressableBox>
        </Link>
      </View>
    </View>
  );
};
