require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))
folly_compiler_flags = '-DFOLLY_NO_CONFIG -DFOLLY_MOBILE=1 -DFOLLY_USE_LIBCPP=1 -Wno-comma -Wno-shorten-64-to-32'

# The native SDK version this package is built against. It must equal the value in
# @react-native-zohosalesiq/mobilisten: both pods attach one Swift package to the RNZohoSalesIQCore pod,
# and React Native keeps the first requirement it sees. Keep it equal to mobilistenSDKVersion in
# Package.swift too. MobilistenCore and MobilistenCallsCore, which the bridge imports, ship in the
# Mobilisten product, so this pod asks for both products.
sdk_version = package["salesiq"]["iosSdkVersion"]
sdk_package_url = "https://github.com/zoho/SalesIQ-Mobilisten-iOS-SP"

# React Native 0.75 and later have the spm_dependency helper, and the pod takes the SDK from its Swift
# package. Earlier versions cannot use a Swift package from a pod, so there the pod falls back to the
# last SDK release on CocoaPods (Mobilisten 11.1.0 and MobilistenCalls 1.3.5).
use_swift_package = respond_to?(:spm_dependency, true)
sdk_pod_version = "11.1.0"
sdk_calls_pod_version = "1.3.5"

Pod::Spec.new do |s|
  s.name         = "RNZohoSalesIQCalls"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.homepage     = package["homepage"]
  s.license      = package["license"]
  s.authors      = package["author"]

  s.platforms    = { :ios => "15.0" }
  s.source       = { :git => package["repository"]["url"], :tag => "v#{s.version}" }

  s.source_files = "ios/**/*.{h,m,mm,swift}"

  if use_swift_package
    # The SDK frameworks are built for the RNZohoSalesIQCore pod, into the shared products folder.
    s.pod_target_xcconfig = { "FRAMEWORK_SEARCH_PATHS" => "$(inherited) \"${PODS_CONFIGURATION_BUILD_DIR}\"" }
  end

  # Use install_modules_dependencies helper to install the dependencies if React Native version >=0.71.0.
  # See https://github.com/facebook/react-native/blob/febf6b7f33fdb4904669f99d795eba4c0f95d7bf/scripts/cocoapods/new_architecture.rb#L79.
  if respond_to?(:install_modules_dependencies, true)
    install_modules_dependencies(s)
  else
    s.dependency "React-Core"

    # Don't install the dependencies when we run `pod install` in the old architecture.
    if ENV['RCT_NEW_ARCH_ENABLED'] == '1' then
      s.compiler_flags = folly_compiler_flags + " -DRCT_NEW_ARCH_ENABLED=1"
      s.pod_target_xcconfig    = {
          "HEADER_SEARCH_PATHS" => "\"$(PODS_ROOT)/boost\"",
          "OTHER_CPLUSPLUSFLAGS" => "-DFOLLY_NO_CONFIG -DFOLLY_MOBILE=1 -DFOLLY_USE_LIBCPP=1",
          "CLANG_CXX_LANGUAGE_STANDARD" => "c++17"
      }
      s.dependency "React-Codegen"
      s.dependency "RCT-Folly"
      s.dependency "RCTRequired"
      s.dependency "RCTTypeSafety"
      s.dependency "ReactCommon/turbomodule/core"
    end
  end

  if use_swift_package
    # The package is attached to the RNZohoSalesIQCore pod's target, not to this pod's. The reason is in
    # RNZohoSalesIQCore.podspec. spm_dependency reads only the name of the spec it is given.
    sdk_owner = Struct.new(:name).new("RNZohoSalesIQCore")
    sdk_dependency = {
      url: sdk_package_url,
      requirement: { kind: "exactVersion", version: sdk_version },
      products: ["Mobilisten", "MobilistenCalls"]
    }
    # React Native 0.89 and later can embed the package's frameworks themselves (embed_frameworks, by
    # default the product names). That step cannot re-sign WebRTCExtras and WebRTC, which ship read-only
    # files, so it is turned off and scripts/embed-ios-sdk-frameworks.sh embeds the frameworks in every
    # version.
    if method(:spm_dependency).parameters.any? { |_, name| name == :embed_frameworks }
      sdk_dependency[:embed_frameworks] = []
    end
    spm_dependency(sdk_owner, **sdk_dependency)

    # Builds RNZohoSalesIQCore, and with it the SDK frameworks, before this pod.
    s.dependency "RNZohoSalesIQCore"
  else
    Pod::UI.puts "[RNZohoSalesIQCalls] This React Native version has no spm_dependency helper (it needs 0.75 or later), " \
      "so the Mobilisten iOS SDK comes from CocoaPods at #{sdk_pod_version} (MobilistenCalls #{sdk_calls_pod_version}) instead of #{sdk_version}."
    s.dependency "Mobilisten", sdk_pod_version
    s.dependency "MobilistenCalls", sdk_calls_pod_version
  end
end
