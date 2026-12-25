import { getHTMLTextDir } from 'intlayer';
import { createContext, type FC, useContext } from 'react';
import {
  Text as NativeText,
  type TextProps as NativeTextProps,
  type TextStyle,
} from 'react-native';
import { useLocale } from 'react-native-intlayer';
import type { ColorName } from '../../theme/colors';
import { type FontWeight, monoFont, sansFonts } from '../../theme/fonts';
import { useColors } from '../../theme/useColors';
import { webProps } from '../../utils/webProps';

type TextSize = 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '4xl';

const SIZES: Record<TextSize, TextStyle> = {
  xs: { fontSize: 12, lineHeight: 18 },
  sm: { fontSize: 14, lineHeight: 22 },
  base: { fontSize: 16, lineHeight: 24 },
  lg: { fontSize: 18, lineHeight: 28 },
  xl: { fontSize: 20, lineHeight: 28 },
  '2xl': { fontSize: 24, lineHeight: 32 },
  '4xl': { fontSize: 40, lineHeight: 44, letterSpacing: -0.8 },
};

type TextProps = NativeTextProps & {
  size?: TextSize;
  color?: ColorName;
  weight?: FontWeight;
  mono?: boolean;
};

/** Whether a text is inside another one, whose style it inherits. */
const IsNestedTextContext = createContext(false);

/**
 * Text in the font and colors of the page. Nested in another `Text`, it only
 * sets the properties it is given, as a `<span>` would.
 */
export const Text: FC<TextProps> = ({
  size,
  color,
  weight,
  mono = false,
  style,
  children,
  ...props
}) => {
  const isNested = useContext(IsNestedTextContext);
  const colors = useColors();
  const { locale } = useLocale();
  // The direction of the page, not of the first word: an Arabic page keeps
  // `Intlayer Database` on the right
  const direction = getHTMLTextDir(locale) === 'rtl' ? 'rtl' : 'ltr';
  const appliedSize = size ?? (isNested ? undefined : 'sm');
  const appliedColor = color ?? (isNested ? undefined : 'foreground');
  const appliedWeight = weight ?? (isNested ? undefined : 'regular');

  return (
    <NativeText
      {...(!isNested && webProps({ dir: direction }))}
      {...props}
      style={[
        !isNested && { writingDirection: direction },
        appliedSize && SIZES[appliedSize],
        appliedColor && { color: colors[appliedColor] },
        appliedWeight && sansFonts[appliedWeight],
        mono && monoFont,
        style,
      ]}
    >
      <IsNestedTextContext.Provider value={true}>
        {children}
      </IsNestedTextContext.Provider>
    </NativeText>
  );
};
