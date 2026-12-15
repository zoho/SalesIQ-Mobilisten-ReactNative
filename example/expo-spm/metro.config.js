const path = require('path'); // No I18N
// Expo's default Metro config detects the yarn-workspaces monorepo on its own (watch folders and
// node_modules lookup paths for the repo root).
const {getDefaultConfig} = require('expo/metro-config'); // No I18N

const projectRoot = __dirname;

// This sample is on a newer React Native than the rest of the workspace, so the repository root
// node_modules holds another copy of these packages. Everything in the bundle (the app, packages/* and
// the hoisted libraries) must load this app's copy, or two React Native runtimes end up in one bundle.
const APP_SINGLETONS = ['react', 'react-native']; // No I18N
const appEntry = path.join(projectRoot, 'index.ts'); // No I18N

const config = getDefaultConfig(projectRoot);
const defaultResolveRequest = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  const resolve = defaultResolveRequest || context.resolveRequest;
  const isSingleton = APP_SINGLETONS.some(name => moduleName === name || moduleName.startsWith(`${name}/`));
  if (isSingleton && !context.originModulePath.startsWith(projectRoot + path.sep)) {
    // Resolve as if the import were written in this app's entry file.
    return resolve({...context, originModulePath: appEntry}, moduleName, platform);
  }
  return resolve(context, moduleName, platform);
};

module.exports = config;
