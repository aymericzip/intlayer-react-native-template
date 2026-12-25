import '../polyfills';
import '../global.css';
import { Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { getHTMLTextDir } from 'intlayer';
import { type FC, useEffect } from 'react';
import { AnalyticsProvider } from 'react-intlayer/analytics';
import { Platform, View } from 'react-native';
import { IntlayerProvider } from 'react-native-intlayer';
import { useAppFonts } from '../theme/fonts';
import { restoreTheme } from '../theme/useTheme';
import { useAppLocale } from '../utils/useAppLocale';

void SplashScreen.preventAutoHideAsync();

/** Gives the locale to the whole app, once it and the fonts are ready. */
const RootLayout: FC = () => {
  const { locale, setLocale } = useAppLocale();
  const isFontReady = useAppFonts();
  const isReady = isFontReady && locale !== undefined;

  useEffect(() => {
    void restoreTheme();
  }, []);

  useEffect(() => {
    if (isReady) void SplashScreen.hideAsync();
  }, [isReady]);

  if (!isReady) return null;

  return (
    <IntlayerProvider locale={locale} setLocale={setLocale}>
      {/* Page views and goals of the web app */}
      {Platform.OS === 'web' && <AnalyticsProvider />}
      <StatusBar style="auto" />
      {/* Arabic and Hebrew mirror the layout at once, without a restart */}
      <View
        style={{
          flex: 1,
          direction: getHTMLTextDir(locale) === 'rtl' ? 'rtl' : 'ltr',
        }}
      >
        <Slot />
      </View>
    </IntlayerProvider>
  );
};

export default RootLayout;
