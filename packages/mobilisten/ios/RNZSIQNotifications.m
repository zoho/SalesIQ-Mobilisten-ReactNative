//
//  RNZSIQNotifications.m
//  RNZohoSalesIQ
//
//  Created by Kishore Kumar A on 17/06/24.
//

#import "RNZSIQNotifications.h"

// RNZSIQNotificationService is the Swift class in RNZSIQNotificationService.swift, declared here the way
// RCT_EXTERN_MODULE declares the bridge class. The SDK calls live in Swift only: from Mobilisten 11.2.0
// MobilistenCore has no Objective-C header, so the APNSMode values cannot be named from Objective-C.
// Keep these selectors in step with the @objc methods of the Swift class.
NS_ASSUME_NONNULL_BEGIN

@interface RNZSIQNotificationService : NSObject

+ (void)enablePush:(NSString *)token isTestDevice:(BOOL)isTestDevice isProductionMode:(BOOL)isProductionMode;
+ (void)processNotificationWithInfo:(NSDictionary *)info;
+ (void)handleNotificationResponse:(NSDictionary *)info;
+ (BOOL)isMobilistenNotification:(NSDictionary *)info;
+ (void)handleNotificationAction:(NSDictionary *)info response:(NSString *)response;
+ (void)handlePushNotificationActionWithActionIdentifier:(NSString * _Nullable)actionIdentifier
                                                userInfo:(NSDictionary *)userInfo
                                            responseText:(NSString * _Nullable)responseText
                                              completion:(void(^)(void))completion;

@end

NS_ASSUME_NONNULL_END

@implementation RNZSIQNotifications

+ (void)enablePush:(NSString *)token isTestDevice:(BOOL)isTestDevice isProductionMode:(BOOL)isProductionMode {
    [RNZSIQNotificationService enablePush:token isTestDevice:isTestDevice isProductionMode:isProductionMode];
}

+ (void)processNotificationWithInfo:(NSDictionary *)info {
    [RNZSIQNotificationService processNotificationWithInfo:info];
}

+ (void)handleNotificationResponse:(NSDictionary *)info {
    [RNZSIQNotificationService handleNotificationResponse:info];
}

+ (BOOL)isMobilistenNotification:(NSDictionary *)info {
    return [RNZSIQNotificationService isMobilistenNotification:info];
}

+ (void)handleNotificationAction:(NSDictionary *)info response:(NSString *)response {
    [RNZSIQNotificationService handleNotificationAction:info response:response];
}

+ (void)handlePushNotificationActionWithActionIdentifier:(NSString * _Nullable)actionIdentifier
                                                 userInfo:(NSDictionary *)userInfo
                                             responseText:(NSString * _Nullable)responseText
                                                completion:(void(^)(void))completion
{
    [RNZSIQNotificationService handlePushNotificationActionWithActionIdentifier:actionIdentifier
                                                                        userInfo:userInfo
                                                                    responseText:responseText
                                                                      completion:completion];
}

@end
