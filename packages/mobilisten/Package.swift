// swift-tools-version: 5.10
//
// Swift Package Manager manifest for React Native's SwiftPM mode (`npx react-native spm`, React Native
// 0.88 or later). CocoaPods builds use RNZohoSalesIQ.podspec and never read this file.
//
// React Native reaches this package through a symlink at
// <app>/ios/build/generated/autolinking/libs/RNZohoSalesIQ, and SwiftPM resolves the two relative
// package paths below from that symlink:
//   ../../../../xcframeworks  ->  <app>/ios/build/xcframeworks   (React Native's prebuilt frameworks)
//   ../../../ios              ->  <app>/ios/build/generated/ios  (this app's codegen output)

import PackageDescription

// The Mobilisten iOS SDK version. Keep it equal to `salesiq.iosSdkVersion` in package.json, which the
// podspec reads, and to the version in @react-native-zohosalesiq/mobilisten-calls.
let mobilistenSDKVersion: Version = "11.2.1"

let reactHeaders: [Target.Dependency] = [
    .product(name: "ReactHeaders", package: "ReactNative"),
    .product(name: "ReactNativeHeaders", package: "ReactNative"),
    .product(name: "ReactNativeDependenciesHeaders", package: "ReactNative"),
    .product(name: "ReactAppHeaders", package: "React-GeneratedCode"),
]

let mobilistenSDK: Target.Dependency = .product(name: "Mobilisten", package: "SalesIQ-Mobilisten-iOS-SP")

let package = Package(
    // Must equal `swiftpmConfig.name` in package.json.
    name: "RNZohoSalesIQ",
    platforms: [.iOS("15.1")],
    products: [
        .library(name: "RNZohoSalesIQ", targets: ["RNZohoSalesIQ", "RNZohoSalesIQObjC"]),
    ],
    dependencies: [
        .package(name: "ReactNative", path: "../../../../xcframeworks"),
        .package(name: "React-GeneratedCode", path: "../../../ios"),
        .package(url: "https://github.com/zoho/SalesIQ-Mobilisten-iOS-SP", exact: mobilistenSDKVersion),
    ],
    targets: [
        // SwiftPM cannot compile Swift and Objective-C in one target, so the bridge is two targets.
        //
        // Objective-C(++): the RCT_EXTERN_MODULE declaration of the bridge and the RNZSIQNotifications
        // helper. It names the Swift classes of the target below without importing them, so it has no
        // dependency on that target; the linker resolves the classes when the product is linked.
        .target(
            name: "RNZohoSalesIQObjC",
            dependencies: reactHeaders,
            path: "ios",
            sources: [
                "RNZohoSalesIQMobilisten.mm",
                "RNZSIQNotifications.m",
            ],
            publicHeadersPath: "include",
            cSettings: [
                .headerSearchPath("include/RNZohoSalesIQ"),
                // CocoaPods defines this on every pod target under the New Architecture; SwiftPM does
                // not. Without it the bridge is not a TurboModule.
                .define("RCT_NEW_ARCH_ENABLED", to: "1"),
            ],
            cxxSettings: [
                .headerSearchPath("include/RNZohoSalesIQ"),
                .define("RCT_NEW_ARCH_ENABLED", to: "1"),
                // Match the configuration of React Native's prebuilt frameworks.
                .define("DEBUG", .when(configuration: .debug)),
                .define("NDEBUG", .when(configuration: .release)),
            ]
        ),
        // Swift: the bridge implementation. It carries the package name so that `import RNZohoSalesIQ`
        // gives an app the same classes as the CocoaPods module; RNZSIQNotificationService.swift
        // re-exports the Objective-C target for that.
        .target(
            name: "RNZohoSalesIQ",
            dependencies: ["RNZohoSalesIQObjC", mobilistenSDK] + reactHeaders,
            path: "ios",
            sources: [
                "RNZohoSalesIQMobilisten.swift",
                "RNZohoSalesIQMobilistenUtils.swift",
                "RNZSIQNotificationService.swift",
            ]
        ),
    ],
    swiftLanguageVersions: [.v5],
    cxxLanguageStandard: .cxx20
)
