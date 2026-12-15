/**
 * React Native CLI configuration for the Swift Package Manager sample.
 *
 * react-native-vector-icons 10 ships no Package.swift, and React Native's SwiftPM mode links only
 * libraries that have one. The sample draws icons with the JavaScript `Icon` component, which needs
 * the font file and not the library's native module, so the library is left out of iOS autolinking.
 * The "Copy icon font" build phase of the Xcode project puts MaterialCommunityIcons.ttf in the app
 * bundle instead. Android links the library as usual.
 */
const VECTOR_ICONS = 'react-native-vector-icons'; // No I18N

module.exports = {
  dependencies: {
    [VECTOR_ICONS]: {
      platforms: {
        ios: null
      }
    }
  }
};
