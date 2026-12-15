// Config plugin: bundles the MaterialCommunityIcons font that the shared UI (components/ui/icons.ts) uses
// through react-native-vector-icons.
//
// Android: the bare sample applies react-native-vector-icons/fonts.gradle; here expo-font's plugin copies
// the .ttf into the app's assets/fonts, where react-native-vector-icons loads it by family name.
// iOS with CocoaPods: the RNVectorIcons pod ships the font as a bundle resource, so only the UIAppFonts
// entry in app.json's infoPlist is needed (no copy here, which would duplicate the resource).
// iOS with Swift Package Manager (experiments.swiftPackageManager in app.json): react-native-vector-icons
// has no Swift package and is left out of iOS autolinking, so expo-font's plugin copies the font there too.
const {withPlugins} = require('expo/config-plugins'); // No I18N

const FONT = require.resolve('react-native-vector-icons/Fonts/MaterialCommunityIcons.ttf'); // No I18N

const withSalesIQIconFont = config => {
  const swiftPackageManager = Boolean(config.experiments && config.experiments.swiftPackageManager);
  const fonts = swiftPackageManager ? {fonts: [FONT]} : {android: {fonts: [FONT]}};
  return withPlugins(config, [['expo-font', fonts]]); // No I18N
};

module.exports = withSalesIQIconFont;
