import type { FC } from 'react';
import { useIntlayer } from 'react-native-intlayer';
import { createStyles } from '../../theme/createStyles';
import { useTheme } from '../../theme/useTheme';
import { MoonIcon, SunIcon } from '../ui/icons';
import { PressableBox } from '../ui/PressableBox';

const useStyles = createStyles((colors) => ({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 34,
    height: 34,
    borderWidth: 1,
    borderRadius: 17,
    borderColor: colors.border,
  },
  hover: { backgroundColor: colors.cardHover },
}));

/** Switches between the light and dark themes, and remembers the choice. */
export const ThemeToggle: FC = () => {
  const styles = useStyles();
  const { header } = useIntlayer('showcase');
  const { theme, setTheme } = useTheme();

  return (
    <PressableBox
      aria-label={header.themeToggleLabel.value}
      onPress={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      style={styles.button}
      hoverStyle={styles.hover}
    >
      {theme === 'dark' ? (
        <SunIcon color="neutral" />
      ) : (
        <MoonIcon color="neutral" />
      )}
    </PressableBox>
  );
};
