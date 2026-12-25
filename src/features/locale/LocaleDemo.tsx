import {
  getHTMLTextDir,
  getLocaleLang,
  getLocaleName,
  getMultilingualUrls,
  localeMap,
} from 'intlayer';
import type { FC, ReactNode } from 'react';
import { View } from 'react-native';
import { useIntlayer, useLocale } from 'react-native-intlayer';
import { CodeBlock } from '../../components/ui/CodeBlock';
import { Columns } from '../../components/ui/Columns';
import { Panel } from '../../components/ui/Panel';
import { PressableBox } from '../../components/ui/PressableBox';
import { Text } from '../../components/ui/Text';
import { getVisibleLocales } from '../../components/ui/visibleLocales';
import { createStyles } from '../../theme/createStyles';

const useStyles = createStyles((colors) => ({
  fact: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  locales: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  locale: {
    flexGrow: 1,
    flexBasis: 100,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.border,
  },
  localeHover: { backgroundColor: colors.cardHover },
  currentLocale: {
    borderColor: colors.accent,
    backgroundColor: colors.accentSoft,
  },
  urls: { marginTop: 12 },
}));

const Fact: FC<{ label: ReactNode; children: ReactNode }> = ({
  label,
  children,
}) => (
  <View style={useStyles().fact}>
    <Text color="neutral">{label}</Text>
    <Text mono>{children}</Text>
  </View>
);

/** Reads the current locale, switches it, and lists the localized URLs. */
export const LocaleDemo: FC = () => {
  const styles = useStyles();
  const content = useIntlayer('locale-card');
  const { locale, setLocale } = useLocale();
  // Path of the page without its locale prefix: the alternates are built from it
  const multilingualUrls = getMultilingualUrls('/');
  const { visibleLocales, hiddenCount } = getVisibleLocales(
    localeMap(({ locale: optionLocale }) => optionLocale),
    locale
  );

  return (
    <Columns>
      <Panel title={content.currentLocaleTitle}>
        <Fact label={content.facts.locale}>{locale}</Fact>
        <Fact label={content.facts.ownName}>{getLocaleName(locale)}</Fact>
        <Fact label={content.facts.htmlLang}>{getLocaleLang(locale)}</Fact>
        <Fact label={content.facts.direction}>{getHTMLTextDir(locale)}</Fact>
      </Panel>

      <>
        <Panel title={content.switchTitle}>
          <Text color="neutral">{content.switchDescription}</Text>
          {/* The first locales and the current one: the header lists them all */}
          <View style={styles.locales}>
            {visibleLocales.map((optionLocale) => (
              <PressableBox
                key={optionLocale}
                aria-selected={optionLocale === locale}
                onPress={() => setLocale(optionLocale)}
                style={[
                  styles.locale,
                  optionLocale === locale && styles.currentLocale,
                ]}
                hoverStyle={optionLocale !== locale && styles.localeHover}
              >
                <Text size="xs" mono color="neutral">
                  {optionLocale}
                </Text>
                <Text numberOfLines={1}>{getLocaleName(optionLocale)}</Text>
              </PressableBox>
            ))}
          </View>
        </Panel>

        <Panel title={content.urlsTitle}>
          <Text color="neutral">{content.urlsDescription}</Text>
          <View style={styles.urls}>
            <CodeBlock
              language="html"
              code={[
                ...visibleLocales.map(
                  (urlLocale) =>
                    `<link rel="alternate" hreflang="${urlLocale}" href="${multilingualUrls[urlLocale]}" />`
                ),
                ...(hiddenCount > 0
                  ? [`<!-- + ${hiddenCount} locales -->`]
                  : []),
              ].join('\n')}
            />
          </View>
        </Panel>
      </>
    </Columns>
  );
};
