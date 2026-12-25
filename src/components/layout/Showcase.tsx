import type { FC } from 'react';
import { View } from 'react-native';
import { useIntlayer } from 'react-native-intlayer';
import { HTMLProvider } from 'react-native-intlayer/html';
import { MarkdownProvider } from 'react-native-intlayer/markdown';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { featureCards } from '../../features/featureCards';
import { createStyles } from '../../theme/createStyles';
import { showFrom, webStyle } from '../../utils/webProps';
import { Callout } from '../markdown/Callout';
import { richTextComponents } from '../markdown/richText';
import { FeatureCard } from '../ui/FeatureCard';
import { Text } from '../ui/Text';
import { Header } from './Header';
import { Hero } from './Hero';
import { ScrollProvider, useScroll } from './ScrollContext';
import { ShowcaseHead } from './ShowcaseHead';
import { TableOfContents } from './TableOfContents';

const cardIds = featureCards.map((featureCard) => featureCard.id);

const useStyles = createStyles((colors) => ({
  page: { flex: 1, backgroundColor: colors.background },
  sheet: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 1280,
    borderColor: colors.border,
    borderStartWidth: 1,
    borderEndWidth: 1,
  },
  columns: { flexDirection: 'row' },
  aside: { width: 240, borderEndWidth: 1, borderColor: colors.border },
  tableOfContents: { padding: 16 },
  cards: { flex: 1, minWidth: 0 },
  card: {
    paddingHorizontal: 24,
    paddingVertical: 48,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  footer: { paddingHorizontal: 24, paddingVertical: 32 },
}));

const Cards: FC = () => {
  const styles = useStyles();
  // The source files of the demos, embedded in a dictionary with `file()`
  const cardSources = useIntlayer('card-sources');
  const { registerCard, registerContainer } = useScroll();

  return (
    <View style={styles.columns} onLayout={registerContainer}>
      <View style={[styles.aside, showFrom('lg')]}>
        <View
          style={[
            styles.tableOfContents,
            webStyle({ position: 'sticky', top: 0 }),
          ]}
        >
          <TableOfContents cardIds={cardIds} />
        </View>
      </View>

      <View role="main" style={styles.cards}>
        {featureCards.map(({ id, docsPath, Demo }, index) => (
          <View
            key={id}
            id={id}
            onLayout={registerCard(id)}
            style={styles.card}
          >
            <FeatureCard
              id={id}
              docsPath={docsPath}
              index={index + 1}
              total={featureCards.length}
              sources={cardSources[id].map(({ name, code }) => ({
                name: name.value,
                code: code.value,
              }))}
            >
              <Demo />
            </FeatureCard>
          </View>
        ))}
      </View>
    </View>
  );
};

/**
 * The page is one ruled sheet, as on intlayer.org: the content sits between
 * two vertical hairlines and every section is closed by a horizontal one.
 */
export const Showcase: FC = () => {
  const styles = useStyles();
  const { footer } = useIntlayer('showcase');
  const { bottom } = useSafeAreaInsets();

  return (
    // Components of the tags every Markdown and HTML node of the app renders
    <MarkdownProvider components={{ ...richTextComponents, Callout }}>
      <HTMLProvider components={richTextComponents}>
        <ShowcaseHead />
        <View style={styles.page}>
          <Header />
          <ScrollProvider>
            <View style={styles.sheet}>
              <Hero featureCount={featureCards.length} />
              <Cards />
              <View style={[styles.footer, { marginBottom: bottom }]}>
                <Text size="xs" mono color="neutral">
                  {footer}
                </Text>
              </View>
            </View>
          </ScrollProvider>
        </View>
      </HTMLProvider>
    </MarkdownProvider>
  );
};
