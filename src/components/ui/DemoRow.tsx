import type { FC, ReactNode } from 'react';
import { View } from 'react-native';
import { createStyles } from '../../theme/createStyles';
import { CodeBlock } from './CodeBlock';
import { Text } from './Text';

const useStyles = createStyles((colors) => ({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 24,
    rowGap: 6,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  api: { flexGrow: 1, flexBasis: 240, minWidth: 0, gap: 4 },
  result: { flexGrow: 2, flexBasis: 240, minWidth: 0 },
}));

type DemoRowProps = {
  /** The API shown, such as `plural()`. */
  api: ReactNode;
  /** The call that produced the result, such as `content.inbox(3)`. */
  call?: string;
  /** Text, rendered in a `Text`. */
  children: ReactNode;
};

/** One line of a demo: the API and its call, then the live result. */
export const DemoRow: FC<DemoRowProps> = ({ api, call, children }) => {
  const styles = useStyles();

  return (
    <View style={styles.row}>
      <View style={styles.api}>
        <Text size="xs" weight="medium" mono>
          {api}
        </Text>
        {call && <CodeBlock code={call} />}
      </View>
      <View style={styles.result}>
        <Text>{children}</Text>
      </View>
    </View>
  );
};
