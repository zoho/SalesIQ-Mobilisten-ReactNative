//
//  RNZSIQCallsNotificationService.swift
//  RNZohoSalesIQ
//
//  Created by Kishore Kumar A on 17/08/25.
//

import Foundation
#if SWIFT_PACKAGE
// Under Swift Package Manager the Objective-C half of the bridge is its own module. Re-exporting it keeps
// `import RNZohoSalesIQCalls` equal to the CocoaPods module, which holds both halves.
@_exported import RNZohoSalesIQCallsObjC
#endif
import MobilistenCalls

// The explicit Objective-C name lets RNZSIQCallsNotifications.m forward to this class without importing
// the generated Swift header.
@objc(RNZSIQCallsNotificationService)
public class RNZSIQCallsNotificationService: NSObject {
    @objc
    @MainActor
    public static func enableVoIP(_ token: String, isTestDevice: Bool, isProductionMode: Bool) {
        let mode = isProductionMode ? "production" : "sandbox"
        RNZohoSalesIQMobilistenCalls.sharedInstance.enableVoIP(token, isTestDevice: isTestDevice, mode: mode)
    }

    @objc
    @MainActor
    public static func handleVoIPNotificationAction(_ info: [AnyHashable : Any], completion: @escaping () -> Void) {
        let stringKeyedInfo = (info as? [String: Any]) ?? [:]
        RNZohoSalesIQMobilistenCalls.sharedInstance.handleVoIPNotificationAction(stringKeyedInfo, completion: completion)
    }
}
