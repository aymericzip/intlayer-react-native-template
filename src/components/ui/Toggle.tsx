import type { FC } from 'react';
import { View } from 'react-native';
import { createStyles } from '../../theme/createStyles';
import { PressableBox } from './PressableBox';

const useStyles = createStyles((colors) => ({
  track: {
    justifyContent: 'center',
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
    width: 44,
    height: 24,
    padding: 2,
    borderRadius: 12,
    backgroundColor: colors.border,
  },
  trackOn: { alignItems: 'flex-end', backgroundColor: colors.accent },
  thumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#fff' },
}));

type ToggleProps = {
  label: string;
  isOn: boolean;
  onChange: (isOn: boolean) => void;
};

/** A switch, the same on iOS, Android and the web. */
export const Toggle: FC<ToggleProps> = ({ label, isOn, onChange }) => {
  const styles = useStyles();

  return (
    <PressableBox
      role="switch"
      aria-label={label}
      aria-checked={isOn}
      onPress={() => onChange(!isOn)}
      style={[styles.track, isOn && styles.trackOn]}
    >
      <View style={styles.thumb} />
    </PressableBox>
  );
};
