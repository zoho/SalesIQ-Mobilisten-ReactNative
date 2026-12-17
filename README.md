[![SupportedLanguages](https://img.shields.io/badge/Platforms-iOS%20%7C%20%20Android-green.svg)](https://www.zoho.com/salesiq/help/developer-section/react-native-sdk-installation.html) [![Version](https://img.shields.io/badge/version-13.0.0-blue.svg)](https://mobilisten.io/) [![Expo Compatible](https://img.shields.io/badge/Expo-Compatible-brightgreen.svg)](https://expo.dev)

# React Native module for SalesIQ Mobilisten SDK

Connect with customers at every step of their journey. Give them the best in-app live chat
experience with Mobilisten. Mobilisten enables customers to reach you from any screen on your app,
get their questions answered, and make better purchase decisions.

## Platform Compatibility

✅ **React Native** - Fully supported  
✅ **Expo** - Fully supported with development builds (Expo Go not supported due to native dependencies)

## Getting Started

[**Mobilisten**](https://mobilisten.io/) is a support chat SDK that comes with a set of highly
configurable APIs to suit your needs. Get started by generating an `App` and `Access` keys for your
bundle ID from the SalesIQ console.

## Requirements

These are the minimum supported versions. You can use newer ones.

| | Minimum | Notes |
| --- | --- | --- |
| **iOS** | iOS 15.0 | Build with Xcode 26.1 or later (Xcode 27 is supported), and with CocoaPods or the Swift Package Manager mode of React Native. The native iOS SDK needs a deployment target of iOS 15.0. React Native 0.76 and later need iOS 15.1, so an app on those versions targets 15.1. |
| **Android** | Android 6.0 (API level 23) | Compile with SDK 35 (Android 15). The SDK adds the permissions that it needs to your app's manifest. |
| **React Native** | 0.75 | Autolinking adds the native modules. On iOS, the SDK comes from a Swift package, which React Native can link from version 0.75. The Swift Package Manager mode needs React Native 0.88 or later, and Expo SDK 59 or later in an Expo app. |
| **Node.js** | Current LTS version | The React Native toolchain needs it. |

## Installation

Follow the steps below to install **Mobilisten** in your React Native app.

> **Upgrading from `react-native-zohosalesiq-mobilisten`?** The old single package is no longer maintained.
> Uninstall it, install the scoped packages below, and replace every import of
> `react-native-zohosalesiq-mobilisten` with `@react-native-zohosalesiq/mobilisten`.

1. Install the packages. `@react-native-zohosalesiq/mobilisten-core` is a required dependency.

```bash
npm install @react-native-zohosalesiq/mobilisten-core @react-native-zohosalesiq/mobilisten
```

(Optional) To use voice calls, also install the calls package. Its
[README](https://github.com/zoho/salesiq-mobilisten-ReactNative/tree/main/packages/mobilisten-calls/README.md)
has the details.

```bash
npm install @react-native-zohosalesiq/mobilisten-calls
```

2. React Native autolinking adds the native modules, so there is no `react-native link` step. Complete the
   native steps for each platform below.

#### Installation steps for iOS

> [!WARNING]
> **CocoaPods is deprecated.** The CocoaPods registry
> [became read-only on December 2, 2026](https://blog.cocoapods.org/CocoaPods-Specs-Repo/) and accepts no new
> versions. The `Mobilisten` and `MobilistenCalls` pods are deprecated, and iOS SDK 11.1.0 is their last release.
>
> - **Swift Package Manager is supported from version 13.0.0.** Use it with the Swift Package Manager mode of
>   React Native 0.88 or later.
> - **Apps that still use CocoaPods keep working** on React Native 0.75 or later. You run `pod install` as
>   usual. The SalesIQ pods use the `spm_dependency` helper of React Native to add the Swift package of the
>   iOS SDK to your project and keep its frameworks in sync, so no SalesIQ pod is downloaded from the
>   CocoaPods registry.

1. Set the deployment target of your app to iOS 15.0 or later (iOS 15.1 on React Native 0.76 and later).

2. Run the command for your app from the `ios` directory:

| Your app | Command | How the iOS SDK is linked | iOS SDK |
| --- | --- | --- | --- |
| React Native 0.88 or later, in Swift Package Manager mode | `npx react-native spm` | React Native links the SDK directly as a Swift package. It reads the `Package.swift` file of each SalesIQ package. | 11.2.1 |
| React Native 0.75 or later, with CocoaPods | `pod install` | You run `pod install` as usual. The SalesIQ pods add the Swift package of the SDK to your project, through the `spm_dependency` helper of React Native. | 11.2.1 |

Xcode downloads the native iOS SDK from GitHub when it builds your app, so the build machine needs access
to `github.com`.

> **Note:** Do not add a `pod 'Mobilisten'`, `pod 'MobilistenCalls'` or `pod 'RNZohoSalesIQ'` entry to your
> `Podfile`. Autolinking adds what the SDK needs. If your `Podfile` has such an entry from an earlier version,
> remove it and run `pod install` again.

3. Add the usage description keys that your app needs to `Info.plist`. The SDK requests these permissions
   when a visitor shares media or records audio. If a key is missing, iOS closes your app when the SDK asks
   for that permission.

```xml
<key>NSPhotoLibraryUsageDescription</key>
<string>Attach photos and files to your chat.</string>
<key>NSPhotoLibraryAddUsageDescription</key>
<string>Save images from your chat to your photo library.</string>
<key>NSCameraUsageDescription</key>
<string>Take and send photos in your chat.</string>
<key>NSMicrophoneUsageDescription</key>
<string>Record and send audio messages, and use voice calls.</string>
```

If visitors can share their location in chat, also add `NSLocationWhenInUseUsageDescription`.

#### Installation steps for Android

1. Add the Zoho Maven repository, so that Gradle can find the native SDK.

For Gradle 6.8 and above, add it to `android/settings.gradle`:

```gradle
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
        maven { url 'https://maven.zohodl.com' }
    }
}
```

For Gradle 6.7 and below, or a project that declares repositories for each project, add it to
`android/build.gradle`:

```gradle
allprojects {
    repositories {
        google()
        mavenCentral()
        maven { url 'https://maven.zohodl.com' }
    }
}
```

2. Register the SDK callbacks in your `MainApplication`, **before** `super.onCreate()`.
   `ZohoSalesIQ.initialize()` does not register them for you. Without this call, your JavaScript listeners
   receive no SDK events.

```kotlin
import com.zohosalesiq.reactlibrary.RNZohoSalesIQ

class MainApplication : Application(), ReactApplication {
    override fun onCreate() {
        RNZohoSalesIQ.registerCallbacks(this)
        super.onCreate()
        // ... your existing setup
    }
}
```

3. If you release builds with `minifyEnabled true`, add this rule to `android/app/proguard-rules.pro`:

```text
-dontwarn kotlinx.parcelize.Parcelize
```

4. Rebuild the app with `npx react-native run-android`.

#### Expo projects

The SDK works in an Expo app that uses a **development build**. It **cannot run in Expo Go**, because it
includes native modules.

```bash
npx expo install @react-native-zohosalesiq/mobilisten-core @react-native-zohosalesiq/mobilisten expo-build-properties
```

- Add the Zoho Maven repository and the ProGuard rule through `expo-build-properties` in `app.json`:

```json
{
  "expo": {
    "plugins": [
      [
        "expo-build-properties",
        {
          "android": {
            "extraMavenRepos": ["https://maven.zohodl.com"],
            "extraProguardRules": "-dontwarn kotlinx.parcelize.Parcelize"
          }
        }
      ]
    ]
  }
}
```

- Add `RNZohoSalesIQ.registerCallbacks(this)` to `MainApplication` with a config plugin, and the usage
  description keys to `ios.infoPlist` in `app.json`. The
  [Expo sample app](https://github.com/zoho/SalesIQ-Mobilisten-ReactNative/tree/master/example/expo) has
  the plugins.
- Recent Expo SDK versions already target iOS 15.1 or later. If your app sets a lower target, raise it to
  `15.1` with `ios.deploymentTarget`.
- By default, an Expo app links its iOS dependencies with CocoaPods, and you change nothing for the SDK. To
  use Swift Package Manager instead (Expo SDK 59 or later), set
  `"experiments": { "swiftPackageManager": true }` in `app.json`. Leave out `expo-dev-client` in this mode:
  Expo SDK 59 cannot link it through Swift Package Manager. The
  [Expo sample app for Swift Package Manager](https://github.com/zoho/SalesIQ-Mobilisten-ReactNative/tree/master/example/expo-spm)
  shows this setup.
- Then run `npx expo prebuild`, and `npx expo run:android` or `npx expo run:ios`.

## New Architecture

The packages include TurboModule specs, and they also run on the legacy architecture. Each package builds
for the architecture that your app is set up for, so you do not change your code.

## Initializing Mobilisten

1. Generate the `App` and `Access` keys for each platform in the SalesIQ console: open **Settings**, select
   **Brands**, choose your brand, and select **Mobile SDK**. Enter the bundle ID on the **iOS** tab and the
   `applicationId` on the **Android** tab.
2. Call the **ZohoSalesIQ.initialize** API with the keys of the current platform, as shown below. The `init`
   and `initWithCallback` APIs are deprecated.

```js
import { Platform } from 'react-native';
import { ZohoSalesIQ } from '@react-native-zohosalesiq/mobilisten';

// OPTIONAL - Only If Calls feature is required.
import { ZohoSalesIQCalls } from '@react-native-zohosalesiq/mobilisten-calls';

let APP_KEY;
let ACCESS_KEY;
if (Platform.OS === 'ios'){
    APP_KEY = "ios_app_key";
    ACCESS_KEY = "ios_access_key";
} else {
    APP_KEY = "android_app_key";
    ACCESS_KEY = "android_access_key";
}

// OPTIONAL - Only If Calls feature is required. Call it before initialize().
ZohoSalesIQCalls.initialiseForiOS();

ZohoSalesIQ.initialize({ appKey: APP_KEY, accessKey: ACCESS_KEY }).then(() => {
  ZohoSalesIQ.Launcher.show(ZohoSalesIQ.Launcher.VisibilityMode.ALWAYS); // Show the chat launcher
  // Your logic after initialization
}).catch((error) => {
  // Handle initialization error
});
```

3. If you wish to show the default chat launcher, use the [**ZohoSalesIQ.Launcher.show()**](https://www.zoho.com/salesiq/help/developer-section/react-native-sdk-launcher-show.html)
   API (Optional).

## API Documentation

You can find the list of all APIs and their
documentation [here](https://www.zoho.com/salesiq/help/developer-section/react-native-sdk-add-event-listener.html)
under the **API Reference** section.
