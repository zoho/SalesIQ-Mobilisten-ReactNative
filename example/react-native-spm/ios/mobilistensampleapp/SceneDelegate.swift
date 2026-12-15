import React
import React_RCTAppDelegate
import ReactAppDependencyProvider
import UIKit

class SceneDelegate: RCTDefaultReactNativeFactoryDelegate, UIWindowSceneDelegate {
  var window: UIWindow?
  var reactNativeFactory: RCTReactNativeFactory?

  func scene(
    _ scene: UIScene,
    willConnectTo session: UISceneSession,
    options connectionOptions: UIScene.ConnectionOptions
  ) {
    guard let windowScene = scene as? UIWindowScene else {
      return
    }

    dependencyProvider = RCTAppDependencyProvider()
    reactNativeFactory = RCTReactNativeFactory(delegate: self)
    window = UIWindow(windowScene: windowScene)
    
    #if DEBUG
    let devMenuConfiguration = RCTDevMenuConfiguration(
      devMenuEnabled: true,
      shakeGestureEnabled: true,
      keyboardShortcutsEnabled: true
    )
    reactNativeFactory?.devMenuConfiguration = devMenuConfiguration
    Self.pointAtMetro()
    #endif
    
    reactNativeFactory?.startReactNative(
      withModuleName: "mobilistensampleapp",
      in: window,
      connectionOptions: connectionOptions
    )

   
  }

  #if DEBUG
  /// The port of this sample's Metro bundler (`yarn start`). It is not 8081, so that this app never loads
  /// the JavaScript of `example/react-native`, whose Metro bundler uses 8081 and serves another React
  /// Native version. In Swift Package Manager mode React Native is a prebuilt framework with 8081 compiled
  /// in, so the port is set here and not through the `RCT_METRO_PORT` build setting.
  private static let metroPort = 8088

  /// Sets the Metro address for this launch, unless `-RCT_jsLocation` was passed as a launch argument.
  private static func pointAtMetro() {
    let key = "RCT_jsLocation" // No I18N
    if UserDefaults.standard.volatileDomain(forName: UserDefaults.argumentDomain)[key] != nil {
      return
    }
    var host = "localhost" // No I18N
    #if !targetEnvironment(simulator)
    // On a device, the React Native build script writes the Mac's address into the app bundle.
    if let path = Bundle.main.path(forResource: "ip", ofType: "txt"),
      let address = try? String(contentsOfFile: path, encoding: .utf8)
        .trimmingCharacters(in: .whitespacesAndNewlines),
      !address.isEmpty
    {
      host = address
    }
    #endif
    RCTBundleURLProvider.sharedSettings().jsLocation = "\(host):\(metroPort)"
  }
  #endif

  func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
    RCTLinkingManager.scene(scene, openURLContexts: URLContexts)
  }

  func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
    RCTLinkingManager.scene(scene, continue: userActivity)
  }

  override func bundleURL() -> URL? {
    #if DEBUG
    RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
    #else
    Bundle.main.url(forResource: "main", withExtension: "jsbundle")
    #endif
  }
}
