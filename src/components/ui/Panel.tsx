import type { FC, ReactNode } from 'react';
import { View } from 'react-native';
import { createStyles } from '../../theme/createStyles';
import { Text } from './Text';

const useStyles = createStyles((colors) => ({
  panel: {
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  header: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    columnGap: 12,
    marginBottom: 12,
  },
}));

type PanelProps = {
  /** Small heading of the panel, usually the API it demonstrates. */
  title?: ReactNode;
  /** Shown at the end of the heading. */
  aside?: ReactNode;
  children: ReactNode;
};

/** A bordered sub-section of a card. */
export const Panel: FC<PanelProps> = ({ title, aside, children }) => {
  const styles = useStyles();

  return (
    <View style={styles.panel}>
      {title && (
        <View style={styles.header}>
          <Text size="xs" weight="medium" color="neutral">
            {title}
          </Text>
          {aside}
        </View>
      )}
      {children}
    </View>
  );
};
