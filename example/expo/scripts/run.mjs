#!/usr/bin/env node
// `yarn android` / `yarn ios`: runs `expo run:<platform>` after making sure the generated native project
// matches PUSH_MODE in config/push.ts. The SalesIQ plugins read that file at prebuild time (the bare sample's
// equivalent is picking the Gradle flavor and the Info.plist value by hand), so a mode change needs a
// prebuild, which this script runs for you when the project is missing or stale.
//
//   yarn android                 → prebuild if needed, then `expo run:android`
//   yarn ios                     → prebuild if needed, then `expo run:ios --device`
//   yarn android --variant debug → extra args are forwarded to `expo run:<platform>`
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const [platform, ...passthrough] = process.argv.slice(2);

if (platform !== 'android' && platform !== 'ios') {
  console.error('Usage: node scripts/run.mjs <android|ios> [expo run arguments]');
  process.exit(1);
}

/** PUSH_MODE ('native' | 'js') from config/push.ts; defaults to 'native' like the bare sample's run script. */
function readPushMode() {
  const source = readFileSync(join(root, 'config', 'push.ts'), 'utf8');
  const match = source.match(/PUSH_MODE\s*=\s*['"](native|js)['"]/);
  return match ? match[1] : 'native';
}

/** The push mode the generated native project was built for, or null when it does not exist yet. */
function generatedPushMode() {
  if (platform === 'android') {
    const manifest = join(root, 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
    if (!existsSync(manifest)) {
      return null;
    }
    return readFileSync(manifest, 'utf8').includes('MyFirebaseMessagingService') ? 'native' : 'js';
  }
  const iosDir = join(root, 'ios');
  if (!existsSync(iosDir)) {
    return null;
  }
  const appDir = readdirSync(iosDir, {withFileTypes: true})
    .filter(entry => entry.isDirectory())
    .map(entry => join(iosDir, entry.name))
    .find(dir => existsSync(join(dir, 'Info.plist')));
  if (!appDir) {
    return null;
  }
  const match = readFileSync(join(appDir, 'Info.plist'), 'utf8').match(
    /<key>SIQPushMode<\/key>\s*<string>(\w+)<\/string>/,
  );
  return match ? match[1] : null;
}

const mode = readPushMode();
const generated = generatedPushMode();
if (generated !== mode) {
  console.log(
    `[run] PUSH_MODE="${mode}" (config/push.ts) but the ${platform} project is ${
      generated ? `"${generated}"` : 'not generated yet'
    } → running prebuild`,
  );
  const prebuild = spawnSync(process.execPath, [join(root, 'scripts', 'prebuild.mjs'), '--platform', platform], {
    stdio: 'inherit',
    cwd: root,
  });
  if (prebuild.status !== 0) {
    process.exit(prebuild.status ?? 1);
  }
}

const run = spawnSync('npx', ['expo', `run:${platform}`, ...passthrough], {stdio: 'inherit', cwd: root});
process.exit(run.status ?? 1);
