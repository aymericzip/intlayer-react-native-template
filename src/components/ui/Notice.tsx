import type { FC, ReactNode } from 'react';
import { View } from 'react-native';
import type { ColorName } from '../../theme/colors';
import { createStyles } from '../../theme/createStyles';
import { useColors } from '../../theme/useColors';
import { Text } from './Text';

type NoticeTone = 'info' | 'success' | 'warning' | 'error';

const TONE_COLORS: Record<NoticeTone, ColorName> = {
  info: 'neutral',
  success: 'success',
  warning: 'warning',
  error: 'error',
};

const useStyles = createStyles((colors) => ({
  notice: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  dot: { width: 6, height: 6, marginTop: 8, borderRadius: 3 },
  text: { flex: 1 },
}));

/** A short message about the state of a demo, such as a missing setup. */
export const Notice: FC<{ tone?: NoticeTone; children: ReactNode }> = ({
  tone = 'info',
  children,
}) => {
  const styles = useStyles();
  const colors = useColors();

  return (
    <View style={styles.notice}>
      <View
        style={[styles.dot, { backgroundColor: colors[TONE_COLORS[tone]] }]}
      />
      <Text style={styles.text}>{children}</Text>
    </View>
  );
};
