import { type ColorName, type Colors, lightColors } from './colors';

/** `accentSoft` → `var(--accent-soft)`, declared in `global.css`. */
const toCSSVariable = (colorName: string): string =>
  `var(--${colorName.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)})`;

const cssVariables = Object.fromEntries(
  Object.keys(lightColors).map((colorName) => [
    colorName as ColorName,
    toCSSVariable(colorName),
  ])
) as Colors;

/** CSS variables: a theme switch repaints the page without a new render. */
export const useColors = (): Colors => cssVariables;
