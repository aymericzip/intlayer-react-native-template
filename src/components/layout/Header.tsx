import { getLocalizedUrl } from 'intlayer';
import type { FC } from 'react';
import { View } from 'react-native';
import { useIntlayer, useLocale } from 'react-native-intlayer';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createStyles } from '../../theme/createStyles';
import { showFrom } from '../../utils/webProps';
import { ExternalLink } from '../ui/ExternalLink';
import { ArrowUpRightIcon, IntlayerMark, ReactMark } from '../ui/icons';
import { Text } from '../ui/Text';
import { LocaleSwitcher } from './LocaleSwitcher';
import { ThemeToggle } from './ThemeToggle';

/** Guide of this framework on intlayer.org. */
export const GUIDE_URL =
  'https://intlayer.org/doc/environment/react-native-and-expo';

const useStyles = createStyles((colors) => ({
  header: {
    borderBottomWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    gap: 8,
    width: '100%',
    maxWidth: 1280,
    height: 56,
    paddingHorizontal: 16,
  },
  framework: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginStart: 'auto',
  },
  link: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    height: 32,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  linkHover: { backgroundColor: colors.cardHover },
}));

/** Bar with the logo, the framework, the docs, the locale and the theme. */
export const Header: FC = () => {
  const styles = useStyles();
  const { header } = useIntlayer('showcase');
  const { locale } = useLocale();
  const { top } = useSafeAreaInsets();

  return (
    <View role="banner" style={[styles.header, { paddingTop: top }]}>
      <View style={styles.content}>
        <IntlayerMark />
        <Text size="lg" weight="semibold">
          Intlayer
        </Text>
        <Text color="neutral" aria-hidden>
          /
        </Text>
        <View style={styles.framework}>
          <ReactMark />
          {/* No room for the name next to the language on a phone */}
          <View style={showFrom('sm')}>
            <Text color="neutral">React Native</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <View style={showFrom('sm')}>
            <ExternalLink
              href={getLocalizedUrl(GUIDE_URL, locale)}
              style={styles.link}
              hoverStyle={styles.linkHover}
            >
              <Text color="neutral">{header.documentation}</Text>
              <ArrowUpRightIcon size={14} color="neutral" />
            </ExternalLink>
          </View>
          <LocaleSwitcher />
          <ThemeToggle />
        </View>
      </View>
    </View>
  );
};
