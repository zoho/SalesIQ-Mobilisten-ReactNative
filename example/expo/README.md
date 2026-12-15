![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android-black.svg)
![Expo](https://img.shields.io/badge/Expo-SDK%2057-000020.svg)
![SalesIQ Mobilisten](https://img.shields.io/badge/SalesIQ%20Mobilisten-React%20Native-1a73e8.svg)

# Mobilisten sample app — Expo

The [React Native sample app](../example/react-native/README.md) as an **Expo development build**: the same eleven
screens, the same design system, the same SalesIQ configuration, built with Expo's Continuous Native
Generation (`expo prebuild`) instead of hand-maintained `android/` and `ios/` folders.

Use it to see how every SDK capability works in an Expo app, and in particular how **push notifications**
work: SalesIQ delivers over FCM and APNs, so an Expo app registers the native device token from
`expo-notifications`, never the Expo push token (`ExponentPushToken[...]`, which only Expo's push service
understands).

## One app, two folders

`../example` is the source of truth. This folder keeps only what Expo does differently.

| Copied verbatim from `../example` (do not edit here) | Expo-owned (edit here) |
|---|---|
| `App.tsx`, `components/`, `constants/`, `navigation/`, `screens/`, `state/`, `store/`, `theme/`, `assets/`, `scripts/listeners.ts` | `config/push.ts`, `scripts/push.ts`, `scripts/permissions.ts`: same exports as the bare files, implemented with `expo-notifications`. `scripts/pushBackground.ts`, `index.ts`, `app.json`, `package.json` (with the Prettier settings), `plugins/`. |

```sh
# from the react-native repo root
yarn example-expo:sync     # copy example/react-native/ → example/expo/ (adds, updates, removes)
yarn example-expo:check    # list drift and exit 1 (also runs in the pre-commit hook)
```

The native setup that the bare sample carries in `example/react-native/android` and `example/react-native/ios` is generated here by
config plugins on every prebuild:

| Plugin | Generates |
|---|---|
| `plugins/withSalesIQAndroid.js` | `RNZohoSalesIQ.registerCallbacks(this)` before `super.onCreate()` in `MainApplication`, and `res/values/salesiq.xml` (SDK bool flags, `Theme.SalesIQ.Base.*` overrides). |
| `plugins/withSalesIQPush.js` | The push integration for the mode in `config/push.ts` (see below), the `firebase-messaging` dependency, `SIQPushMode` in Info.plist, and the iOS VoIP (PushKit) code for calls. |
| `plugins/withSalesIQMavenRepos.js` | Zoho's Maven repository in `android/build.gradle`. |
| `plugins/withSalesIQSigning.js` | Manual iOS signing with the team profile `mobilistendevelopment2026`, as the bare sample. |
| `plugins/withSalesIQIconFont.js` | The MaterialCommunityIcons font for Android (iOS gets it from the RNVectorIcons pod plus `UIAppFonts`). |

Permissions, usage descriptions, background modes and the bundle identifiers live in `app.json`. The
identifiers are the bare sample's (`com.zoho.salesiq.mobilisten.showcase` / `com.mobilisten.development`),
so your SalesIQ keys, `google-services.json` and APNs key carry over. Uninstall the bare sample from a
device before installing this one.

## Adding your App key, Access key and Firebase configuration

The app ships with placeholder credentials (`<YOUR_ANDROID_APP_KEY>` and the others in
`state/settings.ts`) and starts in a "keys required" state. Paste your App key and Access key in the
**Settings** screen of the running app.

The repository carries no `google-services.json`. The app builds and runs without it; Android push needs
your own Firebase project:

1. Add your `google-services.json` in this folder (the root `.gitignore` covers it; do not commit it).
2. Add `"googleServicesFile": "./google-services.json"` to the `android` block of `app.json`.
3. Run `yarn prebuild --clean`.

## Push notification modes

`config/push.ts` has the same `PUSH_MODE` switch as the bare sample. The plugin reads it at prebuild, so
after changing it run `yarn prebuild` (`yarn android` / `yarn ios` do that when the native project is stale).

| Mode | Android | iOS |
|---|---|---|
| `native` | Generated `MyFirebaseMessagingService` forwards FCM to the SDK (`RNZohoSalesIQ.handleNotification` / `enablePush`), like the bare `nativePush` flavor. | Generated `AppDelegate` code asks for permission, registers the APNs token with `enablePush`, and passes taps to `handlePushNotificationAction`, like the bare `AppDelegate.mm`. |
| `js` (default) | `expo-notifications` receives FCM; the background task in `scripts/pushBackground.ts` calls `Notification.isSDKMessage` then `Notification.process`, and the SDK shows the notification. | `expo-notifications` registers the APNs token (`getDevicePushTokenAsync` → `registerPush`) and forwards taps and the inline **Reply** to `handlePushNotificationAction`. |

VoIP push for calls (PushKit) always runs natively, in both modes. In `js` mode on iOS, nothing calls
`processNotificationWithInfo` when a notification is delivered; display and tap-to-open work without it.

Two tokens, one of which SalesIQ can use:

| Token | From | Who can send to it |
|---|---|---|
| Native device token (FCM / APNs) | `Notifications.getDevicePushTokenAsync()` | Any server with the FCM service account or APNs key, including SalesIQ. **Register this one.** |
| Expo push token (`ExponentPushToken[...]`) | `Notifications.getExpoPushTokenAsync()` | Only Expo's push service. SalesIQ cannot use it. |

## Prerequisites

- **Node 20.19.4 or newer** for the Expo CLI (Expo SDK 57). The repo otherwise works on Node 18, so switch
  for this app: `nvm use 20`.
- The workspace installed from the repo root (`yarn install`), which includes this app.
- **A real device.** FCM works on an emulator with Google Play, but APNs and calls need a physical iPhone.
- **iOS signing.** `plugins/withSalesIQSigning.js` signs device builds like the bare sample: manual signing with
  the team's shared profile `mobilistendevelopment2026` (team `UBSBK9A7V2`), which covers
  `com.mobilisten.development`, the push entitlement and the registered devices. The profile must be
  installed on your Mac. Outside the Zoho team, change `teamId` and `profileName` in `app.json`, or remove
  the plugin and pick your team in Xcode.
- Android builds pull the SDK from Zoho's Maven. No credentials are needed.
- SalesIQ console, for the demo brand (already done) or your own brand: push notifications enabled for the
  brand, the FCM **service account** JSON uploaded under **Installation → Android**, and the APNs **.p8 key**
  under **Installation → iOS**. See the [Push notifications](../../docs-site/docs/push-notification.md) guide.

Do **not** run it in Expo Go. The SDK is a native module, so it needs a development build. No Expo account,
EAS project or Expo console is involved.

Expected, harmless warnings:

- `npx expo install --check` reports `react-native@0.86.0 - expected version: 0.86.3` (the monorepo pins
  0.86.0 so only one copy of React Native is installed) and a newer TypeScript.
- `pod install` from a non-interactive shell can fail with `Unicode Normalization not appropriate for
  ASCII-8BIT`. That is CocoaPods needing a UTF-8 locale: run it with `LANG=en_US.UTF-8`.

## Install and run

```sh
# from the repo root
yarn install
cd example/expo
nvm use 20

# generate android/ and ios/ (downloads the Expo bare template once; installs pods)
yarn prebuild

# Android device or emulator
yarn android

# iPhone (installs on the connected device; add --device to pick one)
yarn ios

# Metro for an already installed development build
yarn start
```

`yarn prebuild --clean` regenerates both native folders from scratch. They are git-ignored.

## Test push end to end

1. Install the app on a device, open it, and accept the notification permission.
2. Open **Notifications**. In `js` mode the field shows the live FCM or APNs token and the Events console
   logs `JS_PUSH_TOKEN_REGISTERED`; in `native` mode the banner says the native layer registered it (see
   the `[SIQ-Push]` lines in logcat or Xcode).
3. Start a chat from the launcher and send a message.
4. Put the app in the background and reply from the SalesIQ operator console.
5. A notification arrives. Android shows the SDK's notification; iOS shows the APNs alert with a **Reply**
   action. Tap it: the chat opens.
6. Switch `PUSH_MODE` in `config/push.ts`, run `yarn android` / `yarn ios` again (prebuild runs for you), and
   repeat.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `'ReactAppDependencyProvider/RCTAppDependencyProvider.h' file not found` | Codegen output under `ios/build/generated` is missing. Run `pod install` in `ios/`. |
| `No profiles for 'com.mobilisten.development' were found` | The signing plugin is not applied or the team profile is not installed. See **iOS signing** above. |
| `expo` complains about the Node version | `nvm use 20`. |
| `circular dependency between modules 'Mobilisten' and 'RNZohoSalesIQ'` | The app's `name` in `app.json` became `Mobilisten`, so its Swift module collides with the SDK framework. Keep a different name (the sample uses `Mobilisten Demo`; the iOS display name is set separately in `infoPlist`). |
| The Notifications screen still shows the previous mode after editing `config/push.ts` | Run `yarn prebuild` (or `yarn android` / `yarn ios`, which detect the stale project). |
| Screens differ from the bare sample | Run `yarn example-expo:sync` from the repo root; never edit the copied files here. |

## Keeping the two samples in sync

Every case the bare sample covers is covered here, now and for future changes: shared files are synced,
native configuration is mirrored in `app.json` and the plugins, and a new dependency or seam export is added
to both. The rule and the file lists are in the repo's [CLAUDE.md](../CLAUDE.md#sample-apps-example-and-example/expo-are-one-app),
and the pre-commit hook warns when the copies drift.
