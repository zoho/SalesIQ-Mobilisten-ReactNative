// React Native CLI configuration for this app, read by Expo's autolinking.
//
// With Swift Package Manager every autolinked iOS library must ship a Package.swift.
// react-native-vector-icons does not, and this app only needs its font, which
// plugins/withSalesIQIconFont.js bundles. Its JavaScript loads the font by family name, so the
// native module is not required.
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
