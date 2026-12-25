const { getDefaultConfig } = require('expo/metro-config');
const { configMetroIntlayer } = require('react-native-intlayer/metro');

module.exports = (async () => {
  const defaultConfig = getDefaultConfig(__dirname);

  // Builds the dictionaries, then resolves them for iOS, Android and the web
  return await configMetroIntlayer(defaultConfig);
})();
