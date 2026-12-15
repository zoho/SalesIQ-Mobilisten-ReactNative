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

**iOS**: Minimum deployment target should be set to iOS 15.

**Android**:
Ensure that your project meets the following requirements:

- Minimum Android Version: Android 6.0 (Lollipop) (API Level 23)
- Compile SDK Version: 35 (Android 15)
- Required Permissions:
   - android.permission.INTERNET (Required for network operations)

## Installation

Follow the below steps given below to complete installation of **Mobilisten** in your React-Native
app.

1. Install the **@react-native-zohosalesiq/mobilisten** package using NPM.

```bash
npm install @react-native-zohosalesiq/mobilisten-core @react-native-zohosalesiq/mobilisten
```

(Optional) Run this only if you want to integrate Mobilisten Calls along with Mobilisten
```bash
npm install @react-native-zohosalesiq/mobilisten-core @react-native-zohosalesiq/mobilisten @react-native-zohosalesiq/mobilisten-calls
```
Refer to
this [README](https://github.com/zoho/salesiq-mobilisten-ReactNative/tree/main/packages/mobilisten-calls/README.md)
for more details with calls integration

2. Link the module with the react native app
   If you're using React Native v0.60 or above, the dependency will be linked automatically without
   any steps being taken. **Expo projects with development builds will autolink automatically.**

### Expo Projects

This package is compatible with Expo projects using **development builds** (custom development client). It **cannot run in Expo Go** due to native dependencies.

```bash
# Install the package
npm install @react-native-zohosalesiq/mobilisten-core @react-native-zohosalesiq/mobilisten

# Create a development build
npx expo prebuild
npx expo run:ios
npx expo run:android
```

The package will be automatically linked via Expo autolinking. No additional configuration needed!

#### Android: Auto linking with React Native v0.59 and below

```bash
react-native link @react-native-zohosalesiq/mobilisten-core  @react-native-zohosalesiq/mobilisten
```

(Optional) Run this only if you want to integrate Mobilisten Calls along with Mobilisten
```bash
react-native link @react-native-zohosalesiq/mobilisten-calls
```

#### Android: Manual linking with React Native v0.59 and below

- Add the below code to the `android/settings.gradle`

```Gradle
include ':react-native-zohosalesiq_mobilisten-core'
project(':react-native-zohosalesiq_mobilisten-core').projectDir = new File(rootProject.projectDir, '../node_modules/react-native-zohosalesiq_mobilisten-core/android')
include ':react-native-zohosalesiq_mobilisten'
project(':react-native-zohosalesiq_mobilisten').projectDir = new File(rootProject.projectDir, '../node_modules/react-native-zohosalesiq_mobilisten/android')
```
(Optional)
```Gradle
include ':react-native-zohosalesiq_mobilisten-calls'
project(':react-native-zohosalesiq_mobilisten-calls').projectDir = new File(rootProject.projectDir, '../node_modules/react-native-zohosalesiq_mobilisten-calls/android')
```

- Implement the dependency in the `android/app/build.gradle` file inside `dependencies`

```Gradle
implementation project(':react-native-zohosalesiq_mobilisten')
```

Note: `mobilisten-core` must be linked mandatorily.

#### Installation steps for iOS

1. Navigate to the `ios` folder in the project directory.

2. Run the command for your app from the `ios` directory:

| Your app | Command | How the iOS SDK is linked | iOS SDK |
| --- | --- | --- | --- |
| React Native 0.88 or later, in Swift Package Manager mode | `npx react-native spm` | React Native links the SDK directly as a Swift package. | 11.2.1 |
| React Native 0.75 or later, with CocoaPods | `pod install` | You run `pod install` as usual. The SalesIQ pods add the Swift package of the SDK to your project, through the `spm_dependency` helper of React Native. | 11.2.1 |

From version 13.0.0, the SDK supports Swift Package Manager. The CocoaPods registry
[became read-only on December 2, 2026](https://blog.cocoapods.org/CocoaPods-Specs-Repo/) and accepts no new
versions, so the `Mobilisten` and `MobilistenCalls` pods are deprecated, and iOS SDK 11.1.0 is the last
release. The SDK needs React Native 0.75 or later.

Xcode downloads the native iOS SDK from GitHub when it builds your app, so the build machine needs access
to `github.com`.

> **Note:** Do not add a `pod 'Mobilisten'`, `pod 'MobilistenCalls'` or `pod 'RNZohoSalesIQ'` entry to your
> `Podfile`. Autolinking adds what the SDK needs. If your `Podfile` has such an entry from an earlier version,
> remove it and run `pod install` again.

#### Installation steps for Android

4. Navigate to the **android** folder within the project directory using Android Studio or any other
   platform of choice for Android development.
   Add the following maven repository to the **build.gradle** file.

```gradle
allprojects {
      repositories {
        .....
          maven { url 'https://maven.zohodl.com' }
      }
}
```

5. Click **Sync Now** from the toolbar on the IDE.

## Initializing Mobilisten

1. Generate `App` and `Access` keys for iOS and Android platforms by providing your bundle id.
2. Use the **ZohoSalesIQ.init** API with keys for each platform as shown below.

```js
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

// OPTIONAL - Only If Calls feature is required.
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