import { Platform, type TextStyle, type ViewStyle } from 'react-native';

/** HTML attributes React Native Web forwards, missing from the native types. */
type WebAttributes = {
  'aria-level'?: number;
  dir?: 'ltr' | 'rtl';
  href?: string;
  hrefAttrs?: { target?: string; rel?: string };
  lang?: string;
};

/** Attributes for the web only: `<Text {...webProps({ lang: 'fr' })}>`. */
export const webProps = (attributes: WebAttributes): object =>
  Platform.OS === 'web' ? attributes : {};

/**
 * Shows an element from a screen width: `sm` is 640 px and `lg` 1024 px. A
 * media query of `global.css`, so the pre-rendered page is right at any width.
 * Hidden on iOS and Android.
 */
export const showFrom = (breakpoint: 'sm' | 'lg'): ViewStyle => {
  if (Platform.OS !== 'web') return { display: 'none' };

  const className = `show-from-${breakpoint}`;

  return { $$css: true, [className]: className } as ViewStyle;
};

/** Style properties of the web only, such as `position: 'sticky'`. */
export const webStyle = <Style extends ViewStyle | TextStyle = ViewStyle>(
  style: object
): Style | undefined => (Platform.OS === 'web' ? (style as Style) : undefined);
