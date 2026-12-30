import {
  getLocaleName,
  getLocalizedUrl,
  type LocalesValues,
  localeMap,
} from 'intlayer';
import type { FC } from 'react';
import { useTracker } from 'react-intlayer/analytics';
import { View } from 'react-native';
import { getIntlayer, useIntlayer, useLocale } from 'react-native-intlayer';
import { createStyles } from '../../theme/createStyles';
import { CodeBlock } from '../ui/CodeBlock';
import { Columns } from '../ui/Columns';
import { ExternalLink } from '../ui/ExternalLink';
import { Heading } from '../ui/Heading';
import { ArrowDownIcon, ArrowUpRightIcon } from '../ui/icons';
import { PressableBox } from '../ui/PressableBox';
import { Text } from '../ui/Text';
import { getVisibleLocales } from '../ui/visibleLocales';
import { GUIDE_URL } from './Header';
import { useScroll } from './ScrollContext';

/** Lines before the first locale in the snippet. */
const LINES_BEFORE_LOCALES = 2;

const useStyles = createStyles((colors) => ({
  hero: {
    paddingHorizontal: 24,
    paddingVertical: 64,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  title: { marginTop: 16, maxWidth: 640 },
  description: { marginTop: 20, maxWidth: 560 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 32 },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 44,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderRadius: 22,
  },
  primaryAction: {
    borderColor: colors.foreground,
    backgroundColor: colors.foreground,
  },
  primaryActionHover: { opacity: 0.85 },
  secondaryAction: { borderColor: colors.border },
  secondaryActionHover: { backgroundColor: colors.cardHover },
  snippet: {
    overflow: 'hidden',
    borderWidth: 1,
    borderRadius: 12,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  snippetHeader: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  snippetCode: { paddingVertical: 16 },
  snippetLine: {
    paddingHorizontal: 16,
    borderLeftWidth: 2,
    borderColor: 'transparent',
  },
  currentSnippetLine: {
    borderColor: colors.accent,
    backgroundColor: colors.accentSoft,
  },
  snippetFooter: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    columnGap: 16,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
}));

/** `en` stays bare, `'en-GB'` needs quotes to be a valid object key. */
const toObjectKey = (locale: LocalesValues): string =>
  /^[a-z]+$/.test(locale) ? locale : `'${locale}'`;

/** The content file of the title, with the value of the visible locales. */
const getTitleSnippet = (
  visibleLocales: LocalesValues[],
  hiddenCount: number
): string =>
  [
    'hero: {',
    '  title: insert(t({',
    ...visibleLocales.map(
      (locale) =>
        `    ${toObjectKey(locale)}: '${getIntlayer('showcase', locale).hero.title({ framework: '{{framework}}' })}',`
    ),
    ...(hiddenCount > 0 ? [`    // + ${hiddenCount} locales`] : []),
    '  })),',
    '}',
  ].join('\n');

/**
 * The content file that declares the hero title. It shows the first locales
 * and the current one, whose line lights up when the language changes.
 */
const TitleSnippet: FC = () => {
  const styles = useStyles();
  const { hero } = useIntlayer('showcase');
  const { locale: currentLocale } = useLocale();
  const { visibleLocales, hiddenCount } = getVisibleLocales(
    localeMap(({ locale }) => locale),
    currentLocale
  );
  const currentLineIndex =
    LINES_BEFORE_LOCALES + visibleLocales.indexOf(currentLocale);

  return (
    <View style={styles.snippet}>
      <View style={styles.snippetHeader}>
        <Text size="xs" mono color="neutral">
          showcase.content.ts
        </Text>
      </View>
      <View style={styles.snippetCode}>
        <CodeBlock
          code={getTitleSnippet(visibleLocales, hiddenCount)}
          getLineStyle={(lineIndex) => [
            styles.snippetLine,
            lineIndex === currentLineIndex && styles.currentSnippetLine,
          ]}
        />
      </View>
      <View style={styles.snippetFooter}>
        <CodeBlock code="useIntlayer('showcase').hero.title({ framework })" />
        <Text size="xs" color="neutral">
          {hero.rendered}{' '}
          <Text color="foreground">{getLocaleName(currentLocale)}</Text>
        </Text>
      </View>
    </View>
  );
};

/** Title of the page, its two actions, and the content file behind it. */
export const Hero: FC<{ featureCount: number }> = ({ featureCount }) => {
  const styles = useStyles();
  const { hero, header } = useIntlayer('showcase');
  const { locale } = useLocale();
  const { scrollToCard } = useScroll();
  const { track } = useTracker();

  return (
    <View style={styles.hero}>
      <Columns minColumnWidth={400} gap={48}>
        <View>
          <Text size="xs" mono color="neutral">
            {hero.framework} · {hero.featureCount({ count: featureCount })}
          </Text>
          <Heading level={1} size="4xl" style={styles.title}>
            {hero.title({
              framework: (
                <Text key="framework" color="accent">
                  React Native
                </Text>
              ),
            })}
          </Heading>
          <Text size="lg" color="neutral" style={styles.description}>
            {hero.description}
          </Text>
          <View style={styles.actions}>
            <PressableBox
              onPress={() => {
                track('features_browse_click');
                scrollToCard('locale');
              }}
              style={[styles.action, styles.primaryAction]}
              hoverStyle={styles.primaryActionHover}
            >
              <Text weight="medium" color="background">
                {hero.browse}
              </Text>
              <ArrowDownIcon color="background" />
            </PressableBox>
            <ExternalLink
              href={getLocalizedUrl(GUIDE_URL, locale)}
              style={[styles.action, styles.secondaryAction]}
              hoverStyle={styles.secondaryActionHover}
            >
              <Text weight="medium">{header.documentation}</Text>
              <ArrowUpRightIcon />
            </ExternalLink>
          </View>
        </View>

        <TitleSnippet />
      </Columns>
    </View>
  );
};
