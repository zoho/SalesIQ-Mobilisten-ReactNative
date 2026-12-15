// React Native CLI configuration for this library.
//
// iOS, CocoaPods builds: autolinking adds the script phase below to the app target. It embeds the
// Mobilisten SDK frameworks, which the pod links through Swift Package Manager. The reason is in the
// script's header.
module.exports = {
  dependency: {
    platforms: {
      ios: {
        scriptPhases: [
          {
            name: '[SalesIQ] Embed Mobilisten Calls frameworks',
            path: './scripts/embed-ios-sdk-frameworks.sh',
            execution_position: 'after_compile',
          },
        ],
      },
    },
  },
};
