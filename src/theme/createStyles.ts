import {
  type ImageStyle,
  StyleSheet,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import type { Colors } from './colors';
import { useColors } from './useColors';

type NamedStyles<Styles> = {
  [Name in keyof Styles]: ViewStyle | TextStyle | ImageStyle;
};

/**
 * `StyleSheet.create` with the colors of the theme. Returns a hook; each theme
 * builds its styles once.
 */
export const createStyles = <Styles extends NamedStyles<Styles>>(
  getStyles: (colors: Colors) => Styles & NamedStyles<Styles>
): (() => Styles) => {
  const stylesByColors = new Map<Colors, Styles>();

  return () => {
    const colors = useColors();
    const cachedStyles = stylesByColors.get(colors);

    if (cachedStyles) return cachedStyles;

    const styles = StyleSheet.create<Styles>(getStyles(colors));
    stylesByColors.set(colors, styles);

    return styles;
  };
};
