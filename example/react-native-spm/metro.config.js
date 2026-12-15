const path = require('path'); // No I18N
const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config'); // No I18N

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

// This sample is on a newer React Native than the rest of the workspace, so the repository root
// node_modules holds another copy of these packages. Everything in the bundle (the app, packages/* and
// the hoisted libraries) must load this app's copy, or two React Native runtimes end up in one bundle.
const APP_SINGLETONS = ['react', 'react-native']; // No I18N
const appEntry = path.join(projectRoot, 'index.js'); // No I18N

/**
 * Metro configuration (yarn-workspaces monorepo layout)
 * https://facebook.github.io/metro/docs/configuration
 *
 * @type {import('metro-config').MetroConfig}
 */
const config = {
  // Watch the whole repository so edits to packages/* reload the example app.
  watchFolders: [workspaceRoot],
  resolver: {
    nodeModulesPaths: [
      path.resolve(projectRoot, 'node_modules'),
      path.resolve(workspaceRoot, 'node_modules')
    ],
    resolveRequest: (context, moduleName, platform) => {
      const isSingleton = APP_SINGLETONS.some(
        name => moduleName === name || moduleName.startsWith(`${name}/`)
      );
      if (
        isSingleton &&
        !context.originModulePath.startsWith(projectRoot + path.sep)
      ) {
        // Resolve as if the import were written in this app's entry file.
        return context.resolveRequest(
          {...context, originModulePath: appEntry},
          moduleName,
          platform
        );
      }
      return context.resolveRequest(context, moduleName, platform);
    }
  }
};

module.exports = mergeConfig(getDefaultConfig(projectRoot), config);
