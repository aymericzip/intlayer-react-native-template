import { getLocalizedUrl } from 'intlayer';
import { type FC, type ReactNode, useState } from 'react';
import { View } from 'react-native';
import { useIntlayer, useLocale } from 'react-native-intlayer';
import { createStyles } from '../../theme/createStyles';
import type showcaseContent from '../showcase.content';
import { CodeViewer, type SourceFile } from './CodeViewer';
import { ExternalLink } from './ExternalLink';
import { Heading } from './Heading';
import { ArrowUpRightIcon } from './icons';
import { SegmentedControl } from './SegmentedControl';
import { TabPanel } from './TabPanel';
import { Text } from './Text';

/** Key of a card in the `showcase` dictionary. */
export type FeatureCardId = keyof (typeof showcaseContent)['content']['cards'];

type CardTab = 'demo' | 'code';

type FeatureCardProps = {
  id: FeatureCardId;
  /** Position of the section, shown as `index / total` with two digits. */
  index: number;
  /** Number of sections on the page. */
  total: number;
  /** Path of the documentation page on intlayer.org, such as `doc/concept/variants`. */
  docsPath: string;
  sources: readonly SourceFile[];
  children: ReactNode;
};

const useStyles = createStyles((colors) => ({
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    columnGap: 32,
    rowGap: 16,
    marginBottom: 32,
  },
  // Takes the free space, which leaves the actions at the end of the row
  heading: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 280,
    minWidth: 240,
    maxWidth: 672,
  },
  title: { marginTop: 8 },
  description: { marginTop: 12 },
  actions: {
    flexDirection: 'row',
    flexShrink: 0,
    alignItems: 'center',
    gap: 8,
  },
  docsLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  docsLinkHover: { backgroundColor: colors.cardHover },
}));

/** Writes a position as two digits: `1` → `01`. */
const formatPosition = (position: number): string =>
  String(position).padStart(2, '0');

/**
 * One feature, as a numbered section of the page: title, description, a link
 * to its docs, and a Demo / Code switch.
 */
export const FeatureCard: FC<FeatureCardProps> = ({
  id,
  index,
  total,
  docsPath,
  sources,
  children,
}) => {
  const styles = useStyles();
  const { cards, card } = useIntlayer('showcase');
  const { locale } = useLocale();
  const [tab, setTab] = useState<CardTab>('demo');
  const { title, description } = cards[id];

  return (
    <>
      <View style={styles.header}>
        <View style={styles.heading}>
          <Text size="xs" mono color="neutral">
            {`\u2066${formatPosition(index)} / ${formatPosition(total)}\u2069`}
          </Text>
          <Heading level={2} size="2xl" style={styles.title}>
            {title}
          </Heading>
          <Text color="neutral" style={styles.description}>
            {description}
          </Text>
        </View>

        <View style={styles.actions}>
          <SegmentedControl
            label={card.tabsLabel.value}
            value={tab}
            onChange={setTab}
            options={[
              { value: 'demo', label: card.demo },
              { value: 'code', label: card.code },
            ]}
          />
          <ExternalLink
            href={getLocalizedUrl(`https://intlayer.org/${docsPath}`, locale)}
            style={styles.docsLink}
            hoverStyle={styles.docsLinkHover}
          >
            <Text color="neutral">{card.docs}</Text>
            <ArrowUpRightIcon size={14} color="neutral" />
          </ExternalLink>
        </View>
      </View>

      <TabPanel isActive={tab === 'demo'}>{children}</TabPanel>
      <TabPanel isActive={tab === 'code'}>
        <CodeViewer sources={sources} />
      </TabPanel>
    </>
  );
};
