#!/bin/sh
# Embeds the Mobilisten Calls iOS SDK frameworks in the app bundle (CocoaPods builds).
#
# The RNZohoSalesIQCalls pod links the SDK through Swift Package Manager (spm_dependency in
# RNZohoSalesIQCalls.podspec). Xcode builds the SDK's dynamic frameworks for a pod target, but only an
# app target that depends on the Swift package embeds them, and the app here depends on the pod. Without
# this phase the app builds and then stops at launch with "Library not loaded:
# @rpath/MobilistenCalls.framework/MobilistenCalls".
#
# React Native's autolinking adds this file to the app target as a script phase; see
# react-native.config.js. Keep SDK_FRAMEWORKS in step with the targets of the `Mobilisten` and
# `MobilistenCalls` products in the SDK's Package.swift. The `Mobilisten` product's frameworks are listed
# too, because this pod links them; when @react-native-zohosalesiq/mobilisten is installed its own
# phase copies the same files, which changes nothing.

set -e

SDK_FRAMEWORKS="Mobilisten MobilistenCore MobilistenCallsCore AVCallKitBridge MobilistenCalls MeetingClient WebRTCExtras WebRTC"
# The pod whose target the SDK's Swift package is attached to; see RNZohoSalesIQCore.podspec.
SDK_OWNER_POD="RNZohoSalesIQCore"

# Only a target with a Frameworks folder (an app or an app extension host) embeds frameworks.
if [ -z "${FRAMEWORKS_FOLDER_PATH:-}" ] || [ -z "${TARGET_BUILD_DIR:-}" ]; then
  exit 0
fi

# Before React Native 0.75 the podspec takes the SDK from the MobilistenCalls pod, not from the Swift package.
# CocoaPods embeds a pod's frameworks itself, so there is nothing to do.
if [ -d "${PODS_XCFRAMEWORKS_BUILD_DIR:-${BUILT_PRODUCTS_DIR}/XCFrameworkIntermediates}/MobilistenCalls" ]; then
  exit 0
fi

destination="${TARGET_BUILD_DIR}/${FRAMEWORKS_FOLDER_PATH}"
mkdir -p "${destination}"

for name in ${SDK_FRAMEWORKS}; do
  source=""
  for directory in "${BUILT_PRODUCTS_DIR}" "${BUILT_PRODUCTS_DIR}/PackageFrameworks" "${BUILT_PRODUCTS_DIR}/${SDK_OWNER_POD}"; do
    if [ -d "${directory}/${name}.framework" ]; then
      source="${directory}/${name}.framework"
      break
    fi
  done

  if [ -z "${source}" ]; then
    echo "error: [SalesIQ] ${name}.framework was not found in ${BUILT_PRODUCTS_DIR}. Run 'pod install' again and rebuild."
    exit 1
  fi

  # Headers and module maps are for compiling against the framework; the app bundle needs the binary
  # and its resources.
  rsync -a --delete --exclude "Headers" --exclude "PrivateHeaders" --exclude "Modules" \
    "${source}" "${destination}/"
  # Some SDK frameworks ship read-only files, which codesign cannot re-sign in place.
  chmod -R u+w "${destination}/${name}.framework"

  if [ -n "${EXPANDED_CODE_SIGN_IDENTITY:-}" ] && [ "${CODE_SIGNING_ALLOWED:-YES}" != "NO" ]; then
    /usr/bin/codesign --force --sign "${EXPANDED_CODE_SIGN_IDENTITY}" ${OTHER_CODE_SIGN_FLAGS:-} \
      --preserve-metadata=identifier,entitlements "${destination}/${name}.framework"
  fi

  # Archive only. Xcode stages a ".signature" file for a signed binary framework once for each target
  # that links it, and "xcodebuild archive" stops when it collects two files of one name ("couldn't be
  # copied to Signatures because an item with the same name already exists"). Keep one file per name.
  if [ "${ACTION:-}" = "install" ]; then
    kept=""
    for signature in "${BUILT_PRODUCTS_DIR}/${name}".xcframework-*.signature \
      "${BUILT_PRODUCTS_DIR}"/*/"${name}".xcframework-*.signature; do
      [ -f "${signature}" ] || continue
      file="$(basename "${signature}")"
      case " ${kept} " in
        *" ${file} "*) rm -f "${signature}" ;;
        *) kept="${kept} ${file}" ;;
      esac
    done
  fi
done
