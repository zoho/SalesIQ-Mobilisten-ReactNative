// swift-tools-version: 5.10
//
// Swift Package Manager manifest for React Native's SwiftPM mode (`npx react-native spm`, React Native
// 0.88 or later). CocoaPods builds use RNZohoSalesIQCore.podspec and never read this file.
//
// This package has no code of its own on iOS. React Native's SwiftPM autolinking needs a manifest for
// every package that ships a podspec, and RNZohoSalesIQCore.podspec exists to carry the Mobilisten iOS
// SDK in CocoaPods builds. Under SwiftPM, the mobilisten and mobilisten-calls packages declare the SDK
// themselves.

import PackageDescription

let package = Package(
    // Must equal `swiftpmConfig.name` in package.json.
    name: "RNZohoSalesIQCore",
    platforms: [.iOS("15.1")],
    products: [
        .library(name: "RNZohoSalesIQCore", targets: ["RNZohoSalesIQCore"]),
    ],
    targets: [
        .target(
            name: "RNZohoSalesIQCore",
            path: "ios",
            sources: ["RNZohoSalesIQCore.m"],
            publicHeadersPath: "include",
            cSettings: [
                .headerSearchPath("include/RNZohoSalesIQCore"),
            ]
        ),
    ]
)
