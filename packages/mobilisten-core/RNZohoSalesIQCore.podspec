require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

# This pod carries the Mobilisten iOS SDK for the RNZohoSalesIQ and RNZohoSalesIQCalls pods. It has no
# spm_dependency call of its own: each of those two podspecs attaches the SDK's Swift package to this
# pod's target and then depends on this pod.
#
# Why the SDK is not attached to those pods directly: from React Native 0.89, a static-library pod that
# uses a Swift package is built into the shared products folder. Two such pods with Swift code then put
# two umbrella headers in one folder ("Umbrella for module 'RNZohoSalesIQ' already covers this
# directory"), and a pod that depends on such a pod looks for its module map in the old place. This pod
# avoids both because it has no Swift: CocoaPods keeps the module map of an Objective-C pod under
# Pods/Headers/Public, which the shared products folder does not affect.
Pod::Spec.new do |s|
  s.name         = "RNZohoSalesIQCore"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.homepage     = package["homepage"]
  s.license      = package["license"]
  s.authors      = package["author"]

  s.platforms    = { :ios => "15.0" }
  s.source       = { :git => package["repository"]["url"], :tag => "v#{s.version}" }

  s.source_files = "ios/**/*.{h,m}"

  # The two bridge pods have Swift code, and CocoaPods lets a Swift pod depend only on pods that define
  # a module.
  s.pod_target_xcconfig = { "DEFINES_MODULE" => "YES" }
end
