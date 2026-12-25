/** Colors of the page. The accent is React's blue, and nothing else is tinted. */
export type ColorName =
  | 'background'
  | 'foreground'
  | 'card'
  | 'cardHover'
  | 'border'
  | 'neutral'
  | 'accent'
  | 'accentSoft'
  | 'accentBorder'
  | 'foregroundSoft'
  | 'success'
  | 'successSoft'
  | 'warning'
  | 'warningSoft'
  | 'error'
  | 'codeKeyword'
  | 'codeString'
  | 'codeConstant'
  | 'codeFunction'
  | 'codeComment'
  | 'codeTag';

export type Colors = Record<ColorName, string>;

/** Keep in sync with the variables of `global.css`, used on the web. */
export const lightColors: Colors = {
  background: '#ffffff',
  foreground: '#0a0a0a',
  card: '#fafafa',
  cardHover: '#f2f2f2',
  border: '#e4e4e4',
  neutral: '#636363',
  accent: '#087ea4',
  accentSoft: 'rgba(8, 126, 164, 0.1)',
  accentBorder: 'rgba(8, 126, 164, 0.4)',
  foregroundSoft: 'rgba(10, 10, 10, 0.08)',
  success: '#00884b',
  successSoft: 'rgba(0, 136, 75, 0.08)',
  warning: '#b17000',
  warningSoft: 'rgba(177, 112, 0, 0.12)',
  error: '#c92f33',
  codeKeyword: '#d73a49',
  codeString: '#032f62',
  codeConstant: '#005cc5',
  codeFunction: '#6f42c1',
  codeComment: '#6a737d',
  codeTag: '#22863a',
};

export const darkColors: Colors = {
  background: '#0a0a0a',
  foreground: '#f5f5f5',
  card: '#121212',
  cardHover: '#1d1d1d',
  border: '#232323',
  neutral: '#a1a1a1',
  accent: '#58c4dc',
  accentSoft: 'rgba(88, 196, 220, 0.1)',
  accentBorder: 'rgba(88, 196, 220, 0.4)',
  foregroundSoft: 'rgba(245, 245, 245, 0.1)',
  success: '#4bc680',
  successSoft: 'rgba(75, 198, 128, 0.1)',
  warning: '#eeb154',
  warningSoft: 'rgba(238, 177, 84, 0.14)',
  error: '#f3625d',
  codeKeyword: '#f97583',
  codeString: '#9ecbff',
  codeConstant: '#79b8ff',
  codeFunction: '#b392f0',
  codeComment: '#7d8590',
  codeTag: '#85e89d',
};
