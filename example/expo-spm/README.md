![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android-black.svg)
![Expo](https://img.shields.io/badge/Expo-SDK%2059-000020.svg)
![iOS dependencies](https://img.shields.io/badge/iOS-Swift%20Package%20Manager-orange.svg)

# Mobilisten sample app — Expo with Swift Package Manager

The [Expo sample app](../expo/README.md) with its iOS dependencies linked through **Swift Package
Manager** instead of CocoaPods: the same eleven screens, the same config plugins, the same push modes.
Expo generates the iOS project with `expo prebuild`, then hands it to React Native's SwiftPM mode, so
there is no `pod install` and no Pods workspace.

Use it to check that the Mobilisten packages (`@react-native-zohosalesiq/mobilisten`, `-calls`, `-core`)
work in an Expo app that has left CocoaPods. For the CocoaPods route, use `../expo`.

## What differs from `../expo`

| | `../expo` | this app |
|---|---|---|
| Expo SDK / React Native | 57 / 0.86.0 | 59 / 0.89.0 |
| iOS dependencies | CocoaPods | Swift Package Manager (`"experiments": {"swiftPackageManager": true}` in `app.json`) |
| Mobilisten iOS SDK | the pods fetch it with `spm_dependency`; a script phase embeds the frameworks | each package's `Package.swift`; Xcode embeds the frameworks |
| `expo-dev-client` | installed | **not installed** (see below) |
| Icon font on iOS | from the RNVectorIcons pod | copied by `expo-font` (`plugins/withSalesIQIconFont.js`) |
| Metro port | 8081 | 8089 |
| Node.js | 20.19.4 or newer | 22.13 or newer |

Android is the same as in `../expo`.

### No `expo-dev-client`

Expo SDK 59 cannot link `expo-dev-launcher` and `expo-dev-menu` through Swift Package Manager yet: the
published packages do not carry the prebuilt Debug/Release pair that SwiftPM mode needs for a debug-only
module, and `expo prebuild` stops with "No prebuilt Debug/Release pair was found". So this app is a plain
debug build: it loads its JavaScript from Metro at launch, and the React Native dev menu (shake, or
`Cmd+D` in the simulator) replaces the dev-client launcher. Add `expo-dev-client` back when Expo ships
those prebuilds.

### Libraries without a Swift package

In SwiftPM mode every autolinked iOS library must ship a `Package.swift` (or be one Expo prebuilds).
`react-native-vector-icons` 10 does not, so `react-native.config.js` leaves it out of iOS autolinking and
`expo-font` bundles the one font the app uses. `react-native-gesture-handler` is on 3.5, the first
release line with a `Package.swift`.

## One app, several folders

`../react-native` is the source of truth for the screens, and `../expo` for the Expo wiring. This folder
keeps only what Swift Package Manager changes.

| Copied from `../react-native` (do not edit here) | Copied from `../expo` (do not edit here) | Owned here |
|---|---|---|
| `App.tsx`, `components/`, `constants/`, `navigation/`, `screens/`, `state/`, `store/`, `theme/`, `assets/`, `scripts/listeners.ts` | `config/push.ts`, `scripts/push.ts`, `scripts/permissions.ts`, `scripts/pushBackground.ts`, `scripts/prebuild.mjs`, `scripts/run.mjs`, `index.ts`, `babel.config.js`, `google-services.json`, and every plugin except the Metro port one | `app.json`, `package.json`, `metro.config.js`, `react-native.config.js`, `tsconfig.json`, `types/`, `plugins/withSalesIQMetroPort.js` |

```sh
# from the repository root
yarn example-expo:sync     # copies the shared files into every sample
yarn example-expo:check    # lists drift and exits 1 (also runs in the pre-commit hook)
```

## Prerequisites

- macOS with Xcode 26 or newer for iOS; Android Studio and JDK 17 for Android.
- Node.js 22.13 or newer.
- CocoaPods is still needed on the Mac, once per prebuild: React Native's SwiftPM setup runs
  `pod deintegrate` on the generated project. No pods are installed.

## Install and run

```sh
# from the repository root
yarn install
cd example/expo-spm

# generate ios/ and android/ and set up Swift Package Manager (downloads the Expo template once)
yarn prebuild

# iPhone or simulator
yarn ios

# Android device or emulator
yarn android

# Metro for an app that is already installed
yarn start
```

From the repository root the same commands are `yarn example-expo-spm:ios`, `yarn example-expo-spm:android`
and `yarn example-expo-spm:start`.

`yarn prebuild --clean` regenerates both native folders from scratch. They are git-ignored. To open the
iOS project in Xcode, use `ios/MobilistenDemo.xcodeproj` (there is no `.xcworkspace`).

After `yarn install` or a native dependency change, run `yarn prebuild` again; it repeats the SwiftPM setup.

### Metro port

This app's Metro bundler listens on port **8089**, so it can run next to the other samples, which are on
other React Native versions. An app that loads another sample's JavaScript fails at startup with
`undefined is not a function` in `RNGestureHandlerModule.install()`. The port is in the `start`, `ios`
and `android` scripts of `package.json` and in `app.json` (`plugins/withSalesIQMetroPort.js`, which
writes it to Info.plist). Change it in both places.

### Two React Native versions in one workspace

The repository root is on React Native 0.86 and this app on 0.89, so `react` and `react-native` are
installed in this app's own `node_modules`. `metro.config.js` resolves both to that copy for every file
in the bundle, including `packages/*`.

`types/react-native-compat.d.ts` keeps the copied screens compiling against the newer React Native
typings.

## Push notifications

The repository carries no `google-services.json`. For Android push, add your own file and the
`googleServicesFile` entry in `app.json`, as described in
[the Expo sample's README](../expo/README.md#adding-your-app-key-access-key-and-firebase-configuration).

The push modes, the tokens and the test steps are the same as in `../expo`; see
[its README](../expo/README.md#push-notification-modes). The bundle identifier and the Android package
are the same too (`com.mobilisten.development` / `com.zoho.salesiq.mobilisten.showcase`), so uninstall the
other samples from a device before installing this one.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `No prebuilt Debug/Release pair was found for the debug-only Expo modules` | `expo-dev-client` is installed. Remove it from `package.json` and `app.json` (see above). |
| `Package.swift is missing` for a library during prebuild | The library has no Swift package. Move to a release that ships one, or leave it out of iOS autolinking in `react-native.config.js`. |
| `Unicode Normalization not appropriate for ASCII-8BIT` | CocoaPods needs a UTF-8 locale. `yarn prebuild` sets `LANG` when it is empty; if you run the setup by hand, prefix it with `LANG=en_US.UTF-8`. |
| Red screen: `undefined is not a function` in `RNGestureHandlerModule.install()` | The app loaded another sample's JavaScript. Start this app's Metro with `yarn start` (port 8089). |
| `The iOS project uses Swift Package Manager ... but experiments.swiftPackageManager is not enabled` | The key was removed from `app.json`. Put it back, or run `yarn prebuild --clean` to return to CocoaPods. |
| Screens differ from the bare sample | Run `yarn example-expo:sync` from the repository root; never edit the copied files here. |
