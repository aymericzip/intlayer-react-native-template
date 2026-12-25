import type { FC } from 'react';
import { TextInput, type TextInputProps, type TextStyle } from 'react-native';
import { createStyles } from '../../theme/createStyles';
import { monoFont, sansFonts } from '../../theme/fonts';
import { webProps, webStyle } from '../../utils/webProps';

const useStyles = createStyles((colors) => ({
  field: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.border,
    backgroundColor: colors.background,
    color: colors.foreground,
    fontSize: 14,
  },
  code: { minHeight: 180, fontSize: 12, lineHeight: 20 },
}));

type TextFieldProps = TextInputProps & {
  /** A multiline field for Markdown or HTML, always left to right. */
  isCode?: boolean;
};

export const TextField: FC<TextFieldProps> = ({
  isCode = false,
  style,
  ...props
}) => {
  const styles = useStyles();

  return (
    <TextInput
      multiline={isCode}
      textAlignVertical={isCode ? 'top' : 'center'}
      autoCorrect={!isCode}
      spellCheck={!isCode}
      autoCapitalize={isCode ? 'none' : 'sentences'}
      style={[
        styles.field,
        isCode ? [monoFont, styles.code] : sansFonts.regular,
        isCode && { writingDirection: 'ltr' },
        webStyle<TextStyle>({ resize: 'vertical' }),
        style,
      ]}
      {...(isCode && webProps({ dir: 'ltr' }))}
      {...props}
    />
  );
};
