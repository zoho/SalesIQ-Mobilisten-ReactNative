#!/bin/sh
# Copies the icon font of react-native-vector-icons into the app bundle.
#
# react-native-vector-icons 10 has no Swift package, so it is left out of iOS autolinking (see
# ../react-native.config.js) and nothing else bundles its fonts. The "Copy icon font" build phase of the
# app target runs this file. Info.plist lists the font under UIAppFonts.

set -e

FONT_NAME="MaterialCommunityIcons.ttf"

# Xcode does not load the shell profile, so take the node binary from .xcode.env, as React Native does.
if [ -f "${SRCROOT}/.xcode.env" ]; then
  . "${SRCROOT}/.xcode.env"
fi
if [ -f "${SRCROOT}/.xcode.env.local" ]; then
  . "${SRCROOT}/.xcode.env.local"
fi
NODE_BINARY="${NODE_BINARY:-node}"

# Resolve the library from the app folder, so the copy works wherever the package manager installs it.
cd "${SRCROOT}/.."
FONT_DIR="$("${NODE_BINARY}" -p "require('path').join(require('path').dirname(require.resolve('react-native-vector-icons/package.json')), 'Fonts')")"

if [ ! -f "${FONT_DIR}/${FONT_NAME}" ]; then
  echo "error: ${FONT_NAME} was not found in ${FONT_DIR}. Run 'yarn install' at the repository root."
  exit 1
fi

cp "${FONT_DIR}/${FONT_NAME}" "${TARGET_BUILD_DIR}/${UNLOCALIZED_RESOURCES_FOLDER_PATH}/${FONT_NAME}"
