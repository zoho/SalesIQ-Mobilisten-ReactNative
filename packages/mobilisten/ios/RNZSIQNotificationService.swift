//
//  RNZSIQNotificationService.swift
//  RNZohoSalesIQ
//
//  Created by Kishore Kumar A on 04/03/25.
//

import Foundation
#if SWIFT_PACKAGE
// Under Swift Package Manager the Objective-C half of the bridge is its own module. Re-exporting it keeps
// `import RNZohoSalesIQ` equal to the CocoaPods module, which holds both halves.
@_exported import RNZohoSalesIQObjC
#endif

// The explicit Objective-C name lets RNZSIQNotifications.m forward to this class without importing the
// generated Swift header.
@objc(RNZSIQNotificationService)
public class RNZSIQNotificationService: NSObject {
    @objc
    public static func enablePush(_ token: String, isTestDevice: Bool, isProductionMode: Bool) {
        RNZohoSalesIQMobilisten.enablePush(token: token, isTestDevice: isTestDevice, isProductionMode: isProductionMode)
    }
    
    // Handles a delivered notification. From Mobilisten 11.1.0 this never opens the chat: pass a tap to
    // handleNotificationResponse or handlePushNotificationAction.
    @objc
    public static func processNotificationWithInfo(_ info: [AnyHashable : Any]) {
        RNZohoSalesIQMobilisten.processNotificationWithInfo(info: info)
    }

    // Handles a tap on a SalesIQ notification, for example the notification that launched the app, and
    // opens its chat.
    @objc
    public static func handleNotificationResponse(_ info: [AnyHashable : Any]) {
        RNZohoSalesIQMobilisten.handleNotificationResponse(info: info)
    }
    
    @objc
    public static func isMobilistenNotification(_ info: [AnyHashable : Any]) -> Bool {
        return RNZohoSalesIQMobilisten.isMobilistenNotification(info: info)
    }
    
    @objc
    public static func handleNotificationAction(_ info: [AnyHashable : Any], response: String) {
        RNZohoSalesIQMobilisten.handleNotificationAction(info: info, response: response)
    }

    @objc
    @MainActor
    public static func handlePushNotificationAction(actionIdentifier: String? = nil, userInfo: [AnyHashable: Any], responseText: String? = nil, completion: @escaping () -> Void) {
        RNZohoSalesIQMobilisten.handlePushNotificationAction(actionIdentifier: actionIdentifier, userInfo: userInfo, responseText: responseText, completion: completion)
    }
}
