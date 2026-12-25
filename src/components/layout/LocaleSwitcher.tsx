import { getHTMLTextDir, getLocaleName, localeMap } from 'intlayer';
import { type FC, useState } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { useIntlayer, useLocale } from 'react-native-intlayer';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createStyles } from '../../theme/createStyles';
import { webProps } from '../../utils/webProps';
import { CheckIcon, ChevronDownIcon, GlobeIcon } from '../ui/icons';
import { PressableBox } from '../ui/PressableBox';
import { Text } from '../ui/Text';

const HEADER_HEIGHT = 56;

const useStyles = createStyles((colors) => ({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 34,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 17,
    borderColor: colors.border,
  },
  hover: { backgroundColor: colors.cardHover },
  backdrop: { position: 'absolute', top: 0, bottom: 0, start: 0, end: 0 },
  // Same width as the page, so the menu opens under its button
  page: {
    flex: 1,
    alignItems: 'flex-end',
    alignSelf: 'center',
    width: '100%',
    maxWidth: 1280,
    paddingHorizontal: 16,
    paddingBottom: 16,
    pointerEvents: 'box-none',
  },
  menu: {
    flexGrow: 0,
    width: 240,
    borderWidth: 1,
    borderRadius: 12,
    borderColor: colors.border,
    backgroundColor: colors.background,
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
  },
  menuContent: { padding: 4 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  optionNames: { flex: 1 },
}));

/**
 * Lists the locales with `localeMap`, each named in its own language and in
 * the current one.
 */
export const LocaleSwitcher: FC = () => {
  const styles = useStyles();
  const { header } = useIntlayer('showcase');
  const { locale: currentLocale, setLocale } = useLocale();
  const { top } = useSafeAreaInsets();
  const [isOpen, setIsOpen] = useState(false);

  const close = () => setIsOpen(false);

  return (
    <>
      <PressableBox
        aria-label={header.localeSwitcherLabel.value}
        aria-expanded={isOpen}
        onPress={() => setIsOpen(true)}
        style={styles.button}
        hoverStyle={styles.hover}
      >
        <GlobeIcon color="neutral" />
        <Text>{getLocaleName(currentLocale)}</Text>
        <ChevronDownIcon color="neutral" />
      </PressableBox>

      <Modal
        transparent
        visible={isOpen}
        animationType="fade"
        onRequestClose={close}
      >
        <Pressable
          style={styles.backdrop}
          onPress={close}
          accessible={false}
          tabIndex={-1}
        />
        <View
          style={[
            styles.page,
            {
              paddingTop: top + HEADER_HEIGHT,
              direction:
                getHTMLTextDir(currentLocale) === 'rtl' ? 'rtl' : 'ltr',
            },
          ]}
        >
          <ScrollView
            style={styles.menu}
            contentContainerStyle={styles.menuContent}
          >
            {localeMap(({ locale }) => (
              <PressableBox
                key={locale}
                role="menuitem"
                onPress={() => {
                  setLocale(locale);
                  close();
                }}
                style={styles.option}
                hoverStyle={styles.hover}
              >
                <View style={styles.optionNames}>
                  <Text {...webProps({ lang: locale })}>
                    {getLocaleName(locale)}
                  </Text>
                  <Text size="xs" color="neutral">
                    {getLocaleName(locale, currentLocale)}
                  </Text>
                </View>
                <Text size="xs" mono color="neutral">
                  {locale}
                </Text>
                {locale === currentLocale && <CheckIcon color="accent" />}
              </PressableBox>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </>
  );
};
