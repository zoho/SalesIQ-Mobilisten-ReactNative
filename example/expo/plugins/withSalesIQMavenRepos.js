// Expo config plugin: adds the Maven repositories that the Mobilisten Android SDK is published to.
//
// `expo prebuild` regenerates android/build.gradle from Expo's template, which only knows google() and
// mavenCentral(). The SDK (`com.zoho.salesiq:mobilisten`) is on Zoho's Maven, so a plain Expo app needs
// this one extra repository, exactly like the "Add the Maven repository" step of the native Android
// docs. It resolves the released SDK, as a customer app does.
const {withProjectBuildGradle} = require('expo/config-plugins'); // No I18N

const MARKER = '// @salesiq-maven-repos'; // No I18N

const REPOSITORIES = [
  `        ${MARKER}`,
  "        maven { url 'https://maven.zohodl.com' }" // No I18N
].join('\n'); // No I18N

function addRepositories(contents) {
  if (contents.includes(MARKER)) {
    return contents;
  }
  // Expo's template declares `allprojects { repositories { ... } }`; insert right after that opening.
  const pattern = /allprojects\s*\{\s*\n\s*repositories\s*\{\s*\n/;
  if (!pattern.test(contents)) {
    throw new Error(
      'withSalesIQMavenRepos: could not find "allprojects { repositories {" in android/build.gradle' // No I18N
    );
  }
  return contents.replace(pattern, match => `${match}${REPOSITORIES}\n`);
}

module.exports = function withSalesIQMavenRepos(config) {
  return withProjectBuildGradle(config, gradleConfig => {
    if (gradleConfig.modResults.language !== 'groovy') {
      throw new Error('withSalesIQMavenRepos: only Groovy build.gradle files are supported'); // No I18N
    }
    gradleConfig.modResults.contents = addRepositories(gradleConfig.modResults.contents);
    return gradleConfig;
  });
};
