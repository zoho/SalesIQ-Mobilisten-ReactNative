// Expo's default Metro config detects the yarn-workspaces monorepo on its own (watch folders and
// node_modules lookup paths for the repo root), so nothing else is needed here.
const {getDefaultConfig} = require('expo/metro-config'); // No I18N

module.exports = getDefaultConfig(__dirname);
