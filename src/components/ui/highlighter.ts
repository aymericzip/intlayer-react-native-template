import type { ColorName } from '../../theme/colors';

/** Languages the code blocks of the showcase are highlighted in. */
export type CodeLanguage =
  | 'typescript'
  | 'markdown'
  | 'html'
  | 'shellscript'
  | 'plain';

/** A piece of code and its color. Without one, the color of the text. */
export type CodeToken = { text: string; color?: ColorName };

type TokenRule = { color: ColorName; pattern: string };

const STRING_PATTERN = String.raw`'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"`;

/** Tried in order at each position. No capturing group in a pattern. */
const TOKEN_RULES: Record<CodeLanguage, readonly TokenRule[]> = {
  typescript: [
    {
      color: 'codeComment',
      pattern: String.raw`\/\*[\s\S]*?\*\/|(?<!:)\/\/[^\n]*`,
    },
    {
      color: 'codeString',
      pattern: `${STRING_PATTERN}|${'`'}(?:[^${'`'}\\\\]|\\\\[\\s\\S])*${'`'}`,
    },
    {
      color: 'codeKeyword',
      pattern: String.raw`\b(?:import|export|from|default|const|let|return|if|else|for|of|in|new|await|async|function|type|typeof|keyof|extends|satisfies|as|switch|case|throw|try|catch|void)\b(?!\s*:)|=>|&&|\|\||\?\?|===|!==`,
    },
    {
      color: 'codeConstant',
      pattern: String.raw`\b(?:true|false|null|undefined|\d[\d_.e]*)\b|\b[A-Z][A-Z\d]*_[A-Z\d_]+\b`,
    },
    {
      color: 'codeTag',
      pattern: String.raw`(?<=<\/?)[A-Za-z][\w.]*(?=[\s/>])`,
    },
    { color: 'codeFunction', pattern: String.raw`\b[a-zA-Z_$][\w$]*(?=\()` },
  ],
  html: [
    { color: 'codeComment', pattern: String.raw`<!--[\s\S]*?-->` },
    { color: 'codeTag', pattern: String.raw`(?<=<\/?)[A-Za-z][\w-]*` },
    { color: 'codeFunction', pattern: String.raw`\b[\w-]+(?==")` },
    { color: 'codeString', pattern: String.raw`(?<==)"[^"]*"` },
  ],
  markdown: [
    { color: 'codeConstant', pattern: String.raw`^#{1,6} [^\n]*` },
    { color: 'codeComment', pattern: String.raw`^---$|^> ` },
    { color: 'codeKeyword', pattern: String.raw`^(?:-|\d+\.) ` },
    { color: 'codeTag', pattern: String.raw`<\/?[A-Za-z]\w*>|^\w+(?=: )` },
    { color: 'codeFunction', pattern: String.raw`\*{1,2}[^*\n]+\*{1,2}` },
    {
      color: 'codeString',
      pattern: '`[^`\\n]+`|\\[[^\\]\\n]+\\]\\([^)\\n]+\\)',
    },
  ],
  shellscript: [
    { color: 'codeComment', pattern: String.raw`#[^\n]*` },
    { color: 'codeString', pattern: STRING_PATTERN },
    { color: 'codeConstant', pattern: String.raw`(?<=\s)--?[a-z][\w-]*` },
    { color: 'codeFunction', pattern: String.raw`^[a-z][\w-]*` },
  ],
  plain: [],
};

/** One expression per language: the group that matched gives the rule. */
const buildTokenExpression = (language: CodeLanguage): RegExp =>
  new RegExp(
    TOKEN_RULES[language].map(({ pattern }) => `(${pattern})`).join('|'),
    'gm'
  );

const tokenExpressions = new Map<CodeLanguage, RegExp>();

const getTokenExpression = (language: CodeLanguage): RegExp => {
  const tokenExpression =
    tokenExpressions.get(language) ?? buildTokenExpression(language);
  tokenExpressions.set(language, tokenExpression);

  return tokenExpression;
};

/** Picks the language of a file from its extension. */
export const getLanguageFromFileName = (fileName: string): CodeLanguage => {
  if (fileName.endsWith('.md')) return 'markdown';
  if (fileName.endsWith('.html')) return 'html';
  if (fileName.endsWith('.sh')) return 'shellscript';

  return 'typescript';
};

/**
 * Splits the code into colored tokens, one array per line. A few regular
 * expressions rather than Shiki: Hermes, the engine of React Native, does not
 * run every TextMate grammar, and this works while the page is pre-rendered.
 */
export const highlightCode = (
  code: string,
  language: CodeLanguage
): CodeToken[][] => {
  const lines: CodeToken[][] = [[]];

  const addToken = (text: string, color?: ColorName) => {
    text.split('\n').forEach((lineText, lineIndex) => {
      if (lineIndex > 0) lines.push([]);
      if (lineText) lines.at(-1)?.push({ text: lineText, color });
    });
  };

  if (language === 'plain') return [[{ text: code }]];

  let position = 0;

  for (const match of code.matchAll(getTokenExpression(language))) {
    const ruleIndex = match.slice(1).findIndex((group) => group !== undefined);

    addToken(code.slice(position, match.index));
    addToken(match[0], TOKEN_RULES[language][ruleIndex]?.color);
    position = match.index + match[0].length;
  }
  addToken(code.slice(position));

  return lines;
};
