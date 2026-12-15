// Runs `expo prebuild` for this sample.
//
// Why a wrapper: `expo prebuild` downloads the `expo-template-bare-minimum` package from the npm registry
// that npm is configured with. Zoho's internal npm mirror does not carry the Expo templates, so this
// script fetches the template for the installed Expo SDK from the public registry once, caches it under
// .expo/templates/, and passes it to prebuild with `--template`. Extra arguments are forwarded, so
// `yarn prebuild --clean` or `yarn prebuild --platform android` work as usual.
import {existsSync, mkdirSync, readdirSync, readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname, join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const PUBLIC_REGISTRY = 'https://registry.npmjs.org'; // No I18N
const TEMPLATE_PACKAGE = 'expo-template-bare-minimum'; // No I18N

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(join(projectRoot, 'package.json'));

// The minimum Node.js version comes from "engines" in this app's package.json (">=x.y.z").
const minimumNode = (require('./package.json').engines?.node ?? '').replace(/^>=\s*/, ''); // No I18N
const asNumbers = version => version.split('.').map(Number);
const isOlder = (version, minimum) => {
  const [a, b] = [asNumbers(version), asNumbers(minimum)];
  for (let index = 0; index < 3; index += 1) {
    if ((a[index] ?? 0) !== (b[index] ?? 0)) {
      return (a[index] ?? 0) < (b[index] ?? 0);
    }
  }
  return false;
};
if (minimumNode && isOlder(process.versions.node, minimumNode)) {
  console.error(
    `[prebuild] This sample needs Node ${minimumNode} or newer, but this shell runs Node ${process.versions.node}. ` +
      'Switch to a newer Node.js first.' // No I18N
  );
  process.exit(1);
}

const expoVersion = require('expo/package.json').version;
const sdkMajor = expoVersion.split('.')[0];
const templateSpec = `${TEMPLATE_PACKAGE}@sdk-${sdkMajor}`;
const cacheDir = join(projectRoot, '.expo', 'templates', `sdk-${sdkMajor}`);

function cachedTemplate() {
  if (!existsSync(cacheDir)) {
    return null;
  }
  const tgz = readdirSync(cacheDir).find(name => name.startsWith(TEMPLATE_PACKAGE) && name.endsWith('.tgz'));
  return tgz ? join(cacheDir, tgz) : null;
}

let template = cachedTemplate();
if (!template) {
  console.log(`[prebuild] Downloading ${templateSpec} from ${PUBLIC_REGISTRY} (one-time, cached in .expo/templates)`);
  mkdirSync(cacheDir, {recursive: true});
  const pack = spawnSync(
    'npm',
    ['pack', templateSpec, '--registry', PUBLIC_REGISTRY, '--pack-destination', cacheDir, '--silent'],
    {stdio: 'inherit', cwd: projectRoot}
  );
  if (pack.status !== 0) {
    console.error('[prebuild] Could not download the Expo template.'); // No I18N
    process.exit(pack.status ?? 1);
  }
  template = cachedTemplate();
}

const passthrough = process.argv.slice(2);
console.log(`[prebuild] expo ${expoVersion} → expo prebuild --template ${template} ${passthrough.join(' ')}`.trim());
// CocoaPods (pod install, and pod deintegrate in Swift Package Manager mode) needs a UTF-8 locale; without
// one it stops with "Unicode Normalization not appropriate for ASCII-8BIT".
const env = {...process.env, LANG: process.env.LANG || 'en_US.UTF-8'}; // No I18N
const result = spawnSync('npx', ['expo', 'prebuild', '--template', template, ...passthrough], {
  stdio: 'inherit',
  cwd: projectRoot,
  env,
});
process.exit(result.status ?? 1);
