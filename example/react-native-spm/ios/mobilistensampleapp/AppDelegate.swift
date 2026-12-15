import PushKit
import UIKit
import UserNotifications

// The Mobilisten React Native packages, linked through Swift Package Manager. `RNZohoSalesIQ` gives the
// app `RNZSIQNotifications` (chat push), and `RNZohoSalesIQCalls` gives it `RNZSIQCallsNotifications`
// (VoIP push for calls).
import RNZohoSalesIQ
import RNZohoSalesIQCalls

/// The app delegate owns push: it registers for APNs and VoIP (PushKit) pushes and hands the tokens and
/// the payloads to the Mobilisten SDK. React Native itself starts in `SceneDelegate`.
///
/// This sample has no JavaScript push library, so push is always handled here. It is the Swift
/// counterpart of `example/react-native/ios/mobilistensampleapp/AppDelegate.mm`.
@main
class AppDelegate: UIResponder, UIApplicationDelegate {
  /// The VoIP registry must stay alive for the app's lifetime.
  private var voipRegistry: PKPushRegistry?

  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    NSLog("[SIQ-Push] App launching. Push mode = native")

    // Set the delegate before launch finishes, so a tap on a notification that starts the app reaches
    // userNotificationCenter(_:didReceive:withCompletionHandler:).
    let center = UNUserNotificationCenter.current()
    center.delegate = self
    center.requestAuthorization(options: [.sound, .alert, .badge]) { granted, _ in
      guard granted else {
        return
      }
      DispatchQueue.main.async {
        let reply = UNTextInputNotificationAction(
          identifier: "Reply",
          title: "Reply",
          options: [],
          textInputButtonTitle: "Send",
          textInputPlaceholder: "Message"
        )
        let chatMessageCategory = UNNotificationCategory(
          identifier: "GRPCHATMSG",
          actions: [reply],
          intentIdentifiers: [],
          options: []
        )
        UNUserNotificationCenter.current().setNotificationCategories([chatMessageCategory])
        application.registerForRemoteNotifications()
      }
    }

    // The app was launched by a tap on a notification. From Mobilisten 11.1.0 only a tap API opens
    // its chat.
    if let launchNotification = launchOptions?[.remoteNotification] as? [AnyHashable: Any] {
      NSLog("[SIQ-Push] App launched from a remote notification. userInfo=%@", launchNotification as NSDictionary)
      if RNZSIQNotifications.isMobilistenNotification(launchNotification) {
        RNZSIQNotifications.handleNotificationResponse(launchNotification)
      }
    }

    // Register for VoIP (PushKit) pushes so an incoming SalesIQ call can wake the app when it is in the
    // background or terminated. Requires the "voip" background mode and the Push Notifications
    // capability. The token reaches the Calls SDK in pushRegistry(_:didUpdate:for:) below.
    let registry = PKPushRegistry(queue: .main)
    registry.delegate = self
    registry.desiredPushTypes = [.voIP]
    voipRegistry = registry

    return true
  }

  // MARK: - APNs token

  func application(
    _ application: UIApplication,
    didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data
  ) {
    let token = deviceToken.map { String(format: "%02X", $0) }.joined()
    NSLog("[SIQ-Push] APNs device token received (mode=native): %@", token)
    // isTestDevice is true when the device is registered as a test device in sandbox mode.
    // isProductionMode false uses the APNs sandbox; change it for a release build.
    RNZSIQNotifications.enablePush(token, isTestDevice: true, isProductionMode: false)
    NSLog("[SIQ-Push] enablePush called with APNs token (native chat registration).")
  }

  func application(
    _ application: UIApplication,
    didFailToRegisterForRemoteNotificationsWithError error: Error
  ) {
    NSLog("[SIQ-Push] Failed to register for remote (APNs) notifications: %@", error.localizedDescription)
  }

  // MARK: - Remote notifications

  func application(
    _ application: UIApplication,
    didReceiveRemoteNotification userInfo: [AnyHashable: Any],
    fetchCompletionHandler completionHandler: @escaping (UIBackgroundFetchResult) -> Void
  ) {
    NSLog("[SIQ-Push] didReceiveRemoteNotification:fetchCompletionHandler: (background). userInfo=%@", userInfo as NSDictionary)
    completionHandler(.noData)
  }
}

// MARK: - UNUserNotificationCenterDelegate

extension AppDelegate: UNUserNotificationCenterDelegate {
  func userNotificationCenter(
    _ center: UNUserNotificationCenter,
    willPresent notification: UNNotification,
    withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
  ) {
    let userInfo = notification.request.content.userInfo
    NSLog("[SIQ-Push] willPresentNotification (foreground). userInfo=%@", userInfo as NSDictionary)
    RNZSIQNotifications.processNotification(withInfo: userInfo)
    // No system banner in the foreground: the SDK shows its own in-app notification.
    completionHandler([])
  }

  func userNotificationCenter(
    _ center: UNUserNotificationCenter,
    didReceive response: UNNotificationResponse,
    withCompletionHandler completionHandler: @escaping () -> Void
  ) {
    let userInfo = response.notification.request.content.userInfo
    NSLog("[SIQ-Push] Notification tapped (action=%@). userInfo=%@", response.actionIdentifier, userInfo as NSDictionary)
    // From Mobilisten 11.1.0, processNotification(withInfo:) never opens the chat, so every SalesIQ
    // response goes to handlePushNotificationAction: a tap opens the chat, and Reply, Accept and
    // Decline run their action.
    guard RNZSIQNotifications.isMobilistenNotification(userInfo) else {
      completionHandler()
      return
    }
    let replyText = (response as? UNTextInputNotificationResponse)?.userText
    NSLog("[SIQ-Push] SalesIQ notification response — handlePushNotificationAction (action=%@).", response.actionIdentifier)
    RNZSIQNotifications.handlePushNotificationAction(
      withActionIdentifier: response.actionIdentifier,
      userInfo: userInfo,
      responseText: replyText
    ) {
      completionHandler()
    }
  }
}

// MARK: - VoIP (PushKit)

extension AppDelegate: PKPushRegistryDelegate {
  /// The VoIP push token was issued or updated. Hand it to the Calls SDK so the backend can route
  /// incoming calls to this device. isProductionMode false uses the APNs sandbox; change it for release.
  func pushRegistry(
    _ registry: PKPushRegistry,
    didUpdate pushCredentials: PKPushCredentials,
    for type: PKPushType
  ) {
    guard type == .voIP else {
      return
    }
    let token = pushCredentials.token.map { String(format: "%02x", $0) }.joined()
    NSLog("[SIQ-Push] VoIP (PushKit) token received: %@", token)
    RNZSIQCallsNotifications.enableVoIP(token, isTestDevice: true, isProductionMode: false)
    NSLog("[SIQ-Push] enableVoIP called with PushKit token (calls registration).")
  }

  /// An incoming VoIP push arrived. Forward the payload to the Calls SDK, which presents the call
  /// (CallKit) and calls the completion handler once it is handled.
  func pushRegistry(
    _ registry: PKPushRegistry,
    didReceiveIncomingPushWith payload: PKPushPayload,
    for type: PKPushType,
    completion: @escaping () -> Void
  ) {
    NSLog("[SIQ-Push] Incoming VoIP push received. payload=%@", payload.dictionaryPayload as NSDictionary)
    RNZSIQCallsNotifications.handleVoIPNotificationAction(payload.dictionaryPayload, completion: completion)
  }
}
