// Shared by the SalesIQ plugins: reads PUSH_MODE from config/push.ts so the generated native project always
// matches the JavaScript (the bare sample keeps the same value in sync by hand: Gradle flavor + Info.plist).
const fs = require('fs'); // No I18N
const path = require('path'); // No I18N

/** Returns 'native' | 'js' from config/push.ts, or throws when the file cannot be read. */
function readPushMode(projectRoot) {
  const file = path.join(projectRoot, 'config', 'push.ts'); // No I18N
  const match = fs.readFileSync(file, 'utf8').match(/PUSH_MODE\s*=\s*['"](native|js)['"]/);
  if (!match) {
    throw new Error(`Could not read PUSH_MODE ('native' | 'js') from ${file}`); // No I18N
  }
  return match[1];
}

/** The app root, which Expo exposes on the config object handed to every plugin. */
function projectRootOf(config) {
  return (config._internal && config._internal.projectRoot) || process.cwd();
}

module.exports = {readPushMode, projectRootOf};
