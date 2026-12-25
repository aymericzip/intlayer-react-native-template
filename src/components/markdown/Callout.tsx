import type { FC, ReactNode } from 'react';
import { View } from 'react-native';
import { createStyles } from '../../theme/createStyles';
import { InfoIcon } from '../ui/icons';
import { Blocks } from './richText';

const useStyles = createStyles((colors) => ({
  callout: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  icon: { marginTop: 3 },
  body: { flex: 1 },
}));

/** A component authors can write in Markdown content, as an MDX tag. */
export const Callout: FC<{ children?: ReactNode }> = ({ children }) => {
  const styles = useStyles();

  return (
    <View style={styles.callout}>
      <View style={styles.icon}>
        <InfoIcon color="accent" />
      </View>
      <View style={styles.body}>
        <Blocks>{children}</Blocks>
      </View>
    </View>
  );
};
