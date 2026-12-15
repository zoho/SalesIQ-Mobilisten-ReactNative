//
//  RNZSIQCallsNotifications.m
//  RNZohoSalesIQ
//
//  Created by Kishore Kumar A on 17/08/25.
//

#import "RNZSIQCallsNotifications.h"

// RNZSIQCallsNotificationService is the Swift class in RNZSIQCallsNotificationService.swift, declared here
// the way RCT_EXTERN_MODULE declares the bridge class. The SDK calls live in Swift only: from Mobilisten
// 11.2.0 MobilistenCore has no Objective-C header, so the APNSMode values cannot be named from
// Objective-C. Keep these selectors in step with the @objc methods of the Swift class.
NS_ASSUME_NONNULL_BEGIN

@interface RNZSIQCallsNotificationService : NSObject

+ (void)enableVoIP:(NSString *)token isTestDevice:(BOOL)isTestDevice isProductionMode:(BOOL)isProductionMode;
+ (void)handleVoIPNotificationAction:(NSDictionary *)info completion:(void (^)(void))completion;

@end

NS_ASSUME_NONNULL_END

@implementation RNZSIQCallsNotifications

+ (void)enableVoIP:(NSString *)token isTestDevice:(BOOL)isTestDevice isProductionMode:(BOOL)isProductionMode {
    [RNZSIQCallsNotificationService enableVoIP:token isTestDevice:isTestDevice isProductionMode:isProductionMode];
}

+ (void)handleVoIPNotificationAction:(NSDictionary *)info completion:(void (^)(void))completion {
    [RNZSIQCallsNotificationService handleVoIPNotificationAction:info completion:completion];
}

@end
