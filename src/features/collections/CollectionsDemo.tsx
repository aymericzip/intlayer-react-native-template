import { type FC, useState } from 'react';
import { View } from 'react-native';
import { useIntlayer } from 'react-native-intlayer';
import { useDate } from 'react-native-intlayer/format';
import { CodeBlock } from '../../components/ui/CodeBlock';
import { Columns } from '../../components/ui/Columns';
import { Heading } from '../../components/ui/Heading';
import { Panel } from '../../components/ui/Panel';
import { PressableBox } from '../../components/ui/PressableBox';
import { Text } from '../../components/ui/Text';
import { createStyles } from '../../theme/createStyles';

const useStyles = createStyles((colors) => ({
  body: { gap: 12 },
  entry: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  selectedEntry: { backgroundColor: colors.cardHover },
  tags: { flexDirection: 'row', gap: 4, marginTop: 4 },
  tag: {
    paddingHorizontal: 6,
    borderWidth: 1,
    borderRadius: 6,
    borderColor: colors.border,
  },
  article: { paddingTop: 12, borderTopWidth: 1, borderColor: colors.border },
}));

/** Detail page: one item of the collection, by its id. */
const ChangelogEntry: FC<{ itemId: string }> = ({ itemId }) => {
  const styles = useStyles();
  const entry = useIntlayer('changelog', { item: itemId });

  if (!entry) return null;

  return (
    <View style={styles.body}>
      <CodeBlock code={`useIntlayer('changelog', { item: '${itemId}' })`} />
      <View>
        <Heading level={3} size="lg">
          {entry.title}
        </Heading>
        <Text color="neutral">{entry.summary}</Text>
      </View>
      <View style={styles.article}>{entry.body}</View>
    </View>
  );
};

/** Metadata list, one item, and the whole collection. */
export const CollectionsDemo: FC = () => {
  const styles = useStyles();
  const content = useIntlayer('collections-card');
  const formatDate = useDate();
  // List page: the metadata of each item, without its content
  const entries = [...useIntlayer('changelog', { metadataOnly: true })].sort(
    (entryA, entryB) => entryB.date.localeCompare(entryA.date)
  );
  // The whole collection: an array of items
  const allEntries = useIntlayer('changelog');
  const [selectedId, setSelectedId] = useState(entries[0]?.id ?? 'v3-0');

  return (
    <Columns>
      <>
        <Panel title={content.metadataTitle}>
          <View style={styles.body}>
            <Text color="neutral">{content.metadataDescription}</Text>
            <CodeBlock code="useIntlayer('changelog', { metadataOnly: true })" />
            <View>
              {entries.map((entry) => (
                <PressableBox
                  key={entry.id}
                  aria-selected={entry.id === selectedId}
                  onPress={() => setSelectedId(entry.id)}
                  style={[
                    styles.entry,
                    entry.id === selectedId && styles.selectedEntry,
                  ]}
                  hoverStyle={styles.selectedEntry}
                >
                  <Text>
                    <Text mono>v{entry.version}</Text>{' '}
                    <Text size="xs" color="neutral">
                      {formatDate(entry.date, {
                        dateStyle: 'medium',
                        timeZone: 'UTC',
                      })}
                    </Text>
                  </Text>
                  <View style={styles.tags}>
                    {entry.tags.map((tag) => (
                      <View key={tag} style={styles.tag}>
                        <Text size="xs" color="neutral">
                          {tag}
                        </Text>
                      </View>
                    ))}
                  </View>
                </PressableBox>
              ))}
            </View>
          </View>
        </Panel>

        <Panel title={content.allTitle}>
          <View style={styles.body}>
            <Text color="neutral">
              {content.allDescription({ count: allEntries.length })}
            </Text>
            <View>
              {allEntries.map((entry) => (
                <Text key={entry.title.value}>· {entry.title}</Text>
              ))}
            </View>
          </View>
        </Panel>
      </>

      <Panel title={content.itemTitle}>
        <ChangelogEntry itemId={selectedId} />
      </Panel>
    </Columns>
  );
};
