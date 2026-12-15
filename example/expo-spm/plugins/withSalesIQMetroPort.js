// Config plugin: gives this sample its own Metro port, so that it can run next to the Metro bundlers of
// the other samples, which are on other React Native versions. An app that loads another sample's
// JavaScript fails at startup.
//
// With Swift Package Manager, React Native is a prebuilt framework with port 8081 compiled in. Expo reads
// the port from the `RCTMetroPort` Info.plist key at launch instead, and writes `$(RCT_METRO_PORT)` there,
// which is empty for a build started from Xcode. This plugin writes the number itself, so every Debug
// build of this app looks for Metro on the same port, however it was started.
//
// Keep `port` in app.json in step with the `--port` of the `start`, `ios` and `android` scripts in
// package.json.
const {withInfoPlist} = require('expo/config-plugins'); // No I18N

const withSalesIQMetroPort = (config, props = {}) => {
  const port = String(props.port || 8089);
  return withInfoPlist(config, config => {
    config.modResults.RCTMetroPort = port;
    return config;
  });
};

module.exports = withSalesIQMetroPort;
