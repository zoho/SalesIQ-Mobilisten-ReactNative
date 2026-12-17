[![SupportedLanguages](https://img.shields.io/badge/Platforms-iOS%20%7C%20%20Android-green.svg)](https://www.zoho.com/salesiq/help/developer-section/react-native-sdk-installation.html) [![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://mobilisten.io/)

# React Native module for SalesIQ Mobilisten Calls SDK

## Requirements

The calls package needs the same minimum versions as the core SDK.

| | Minimum | Notes |
| --- | --- | --- |
| **iOS** | iOS 15.0 | Build with Xcode 26.1 or later (Xcode 27 is supported). React Native 0.76 and later need iOS 15.1, so an app on those versions targets 15.1. |
| **Android** | Android 6.0 (API level 23) | Compile with SDK 35 (Android 15). The native calls library is built with Kotlin 2.0, so use an Android Gradle Plugin 8 and Kotlin 2.0 toolchain. |
| **React Native** | 0.75 | The Swift Package Manager mode needs React Native 0.88 or later. |
| **Packages** | | Install `@react-native-zohosalesiq/mobilisten` and `@react-native-zohosalesiq/mobilisten-core` along with this package. |

**Android permissions:** The SDK adds the permissions that every call needs to your app's manifest. Two more
are optional. Google Play restricts both, so add them only if your app needs them:

- `android.permission.USE_FULL_SCREEN_INTENT` (Shows an incoming call over the lock screen.)
- `android.permission.SYSTEM_ALERT_WINDOW` (Lets the floating call view stay on the screen over other apps.)

## Installation

Follow the steps below to install **Mobilisten Calls** in your React Native app. First, complete the setup
of the base SDK, which its
[README](https://github.com/zoho/salesiq-mobilisten-ReactNative/tree/main/packages/mobilisten/README.md)
describes. It includes the Zoho Maven repository on Android.

1. Install the packages. The Mobilisten package is mandatory for calls to work.

```bash
npm install @react-native-zohosalesiq/mobilisten-core @react-native-zohosalesiq/mobilisten @react-native-zohosalesiq/mobilisten-calls
```

2. React Native autolinking adds the native modules, so there is no `react-native link` step.

#### Installation steps for iOS

> [!WARNING]
> **CocoaPods is deprecated.** The CocoaPods registry
> [became read-only on December 2, 2026](https://blog.cocoapods.org/CocoaPods-Specs-Repo/) and accepts no new
> versions. The `Mobilisten` and `MobilistenCalls` pods are deprecated, and iOS SDK 11.1.0 is their last release.
>
> - **Swift Package Manager is supported from version 1.0.0 of this package.** Use it with the Swift
>   Package Manager mode of React Native 0.88 or later.
> - **Apps that still use CocoaPods keep working** on React Native 0.75 or later. You run `pod install` as
>   usual. The SalesIQ pods use the `spm_dependency` helper of React Native to add the Swift package of the
>   iOS SDK to your project and keep its frameworks in sync, so no SalesIQ pod is downloaded from the
>   CocoaPods registry.

1. Set the deployment target of your app to iOS 15.0 or later (iOS 15.1 on React Native 0.76 and later).

2. Run the `pod install` command from the `ios` directory. If your app uses the Swift Package Manager mode
   of React Native 0.88 or later, run `npx react-native spm` instead.

Xcode downloads the native iOS SDK (11.2.1) from GitHub as a Swift package when it builds your app, so the
build machine needs access to `github.com`.

> **Note:** Do not add a `pod 'Mobilisten'`, `pod 'MobilistenCalls'` or `pod 'RNZohoSalesIQ'` entry to your
> `Podfile`. Autolinking adds what the SDK needs. If your `Podfile` has such an entry from an earlier version,
> remove it and run `pod install` again.

3. Add the microphone and Bluetooth usage descriptions to `Info.plist`. If a key is missing, iOS closes
   your app when the SDK asks for that permission.

```xml
<key>NSMicrophoneUsageDescription</key>
<string>We need microphone access so you can talk to our support team.</string>
<key>NSBluetoothAlwaysUsageDescription</key>
<string>We use Bluetooth so you can talk through your headset during a call.</string>
```

4. In Xcode, open **Signing & Capabilities**, and turn on these **Background Modes**: *Audio, AirPlay, and
   Picture in Picture*, *Voice over IP*, and *Remote notifications*.

#### Installation steps for Android

1. Add the Zoho Maven repository, if the base SDK setup has not added it yet.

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

For Gradle 6.7 and below, add it to `android/build.gradle`:

```gradle
allprojects {
    repositories {
        google()
        mavenCentral()
        maven { url 'https://maven.zohodl.com' }
    }
}
```

2. (Optional) Register the calls callbacks in your `MainApplication`, before `super.onCreate()`. Your app
   then captures the call events that arrive on a cold start, for example when an incoming call starts
   your app.

```kotlin
import com.zohosalesiq.reactlibrary.RNZohoSalesIQ
import com.zoho.salesiq.calls.reactlibrary.RNZohoSalesIQCalls

class MainApplication : Application(), ReactApplication {
    override fun onCreate() {
        RNZohoSalesIQ.registerCallbacks(this)
        RNZohoSalesIQCalls.registerCallbacks(this)
        super.onCreate()
        // ... your existing setup
    }
}
```

#### Expo projects

Add `NSMicrophoneUsageDescription` and `NSBluetoothAlwaysUsageDescription` to `ios.infoPlist` in `app.json`,
and add `audio`, `voip`, and `remote-notification` to `ios.infoPlist.UIBackgroundModes`. The package needs a
development build. It cannot run in Expo Go.

## Initialization

Call `ZohoSalesIQCalls.initialiseForiOS()` **before** `ZohoSalesIQ.initialize()`. On Android, this call does
nothing.

```js
import { ZohoSalesIQ } from '@react-native-zohosalesiq/mobilisten';
import { ZohoSalesIQCalls } from '@react-native-zohosalesiq/mobilisten-calls';

ZohoSalesIQCalls.initialiseForiOS();
ZohoSalesIQ.initialize({ appKey: APP_KEY, accessKey: ACCESS_KEY });
```

## New Architecture support: (RN >= 0.73)

To take advantage of the new architecture

1. **iOS**
- Open the `ios/Podfile`  file
  Add `ENV['RCT_NEW_ARCH_ENABLED'] = '1'` in the main scope of your `Podfile`
```diff
# Resolve react_native_pods.rb with node to allow for hoisting
+ ENV['RCT_NEW_ARCH_ENABLED'] = '1'
require Pod::Executable.execute_command('node', ['-p',
  'require.resolve(
    "react-native/scripts/react_native_pods.rb",
    {paths: [process.argv[1]]},
  )', __dir__]).strip
```

- Navigate to the `ios` folder under the project directory and run `pod install`.

2. **Android**
- Open the `android/gradle.properties` file.
  Toggle the `newArchEnabled` flag from `false` to `true`.

```diff
# Use this property to enable support to the new architecture.
# This will allow you to use TurboModules and the Fabric render in
# your application. You should enable this flag either if you want
# to write custom TurboModules/Fabric components OR use libraries that
# are providing them.
+ newArchEnabled=true
- newArchEnabled=false
```

> **Note:** While switching between old architecture and new architecture remove the node_modules folder and then run your project.

## API Documentation
You can find the list of all APIs and their documentation [here](https://www.zoho.com/salesiq/help/developer-section/react-native-sdk-add-event-listener.html) under the **API Reference** section.
