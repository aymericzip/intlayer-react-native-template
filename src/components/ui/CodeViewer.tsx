import { type FC, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { createStyles } from '../../theme/createStyles';
import { CodeBlock } from './CodeBlock';
import { getLanguageFromFileName } from './highlighter';
import { PressableBox } from './PressableBox';
import { TabPanel } from './TabPanel';
import { Text } from './Text';

/** A source file shown in the code tab of a card. */
export type SourceFile = {
  /** Path shown in the tab, such as `contentNodes.content.ts`. */
  name: string;
  code: string;
};

const useStyles = createStyles((colors) => ({
  viewer: {
    overflow: 'hidden',
    borderWidth: 1,
    borderRadius: 12,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  tabs: { flexGrow: 0, borderBottomWidth: 1, borderColor: colors.border },
  tabsContent: { gap: 4, padding: 6 },
  tab: {
    justifyContent: 'center',
    height: 28,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  activeTab: { backgroundColor: colors.foregroundSoft },
  code: { maxHeight: 512 },
  codeContent: { padding: 16 },
}));

/** Tabs of source files. The code is selectable on the web. */
export const CodeViewer: FC<{ sources: readonly SourceFile[] }> = ({
  sources,
}) => {
  const styles = useStyles();
  const [activeName, setActiveName] = useState(sources[0]?.name);

  return (
    <View style={styles.viewer}>
      <ScrollView
        horizontal
        style={styles.tabs}
        contentContainerStyle={styles.tabsContent}
      >
        {sources.map(({ name }) => (
          <PressableBox
            key={name}
            role="tab"
            aria-selected={name === activeName}
            onPress={() => setActiveName(name)}
            style={[styles.tab, name === activeName && styles.activeTab]}
          >
            <Text
              size="xs"
              mono
              color={name === activeName ? 'foreground' : 'neutral'}
            >
              {name}
            </Text>
          </PressableBox>
        ))}
      </ScrollView>
      {sources.map(({ name, code }) => (
        <TabPanel key={name} isActive={name === activeName}>
          <ScrollView
            nestedScrollEnabled
            style={styles.code}
            contentContainerStyle={styles.codeContent}
          >
            <CodeBlock
              code={code.trimEnd()}
              language={getLanguageFromFileName(name)}
            />
          </ScrollView>
        </TabPanel>
      ))}
    </View>
  );
};
