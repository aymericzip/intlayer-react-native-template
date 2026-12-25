import type { FC, ReactNode } from 'react';
import { View } from 'react-native';
import { createStyles } from '../../theme/createStyles';
import { Text } from './Text';

const useStyles = createStyles((colors) => ({
  line: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.border },
  activeDot: { backgroundColor: colors.success },
  text: { flex: 1 },
}));

/** A status with its dot: green when `isActive`, grey otherwise. */
export const StatusLine: FC<{ isActive: boolean; children: ReactNode }> = ({
  isActive,
  children,
}) => {
  const styles = useStyles();

  return (
    <View style={styles.line}>
      <View style={[styles.dot, isActive && styles.activeDot]} />
      <Text style={styles.text}>{children}</Text>
    </View>
  );
};
