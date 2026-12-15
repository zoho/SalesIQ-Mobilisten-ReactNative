//
//  RNZSIQNotifications.h
//  RNZohoSalesIQ
//
//  Created by Kishore Kumar A on 17/06/24.
//

#import <Foundation/Foundation.h>
#import <UIKit/UIKit.h>
NS_ASSUME_NONNULL_BEGIN

@interface RNZSIQNotifications : NSObject

typedef void (^RNZohoSalesIQRemoteNotificationCallback)(UIBackgroundFetchResult result);

+ (void)enablePush:(NSString *)token isTestDevice:(BOOL)isTestDevice isProductionMode:(BOOL)isProductionMode;

// Handles a delivered notification. From Mobilisten 11.1.0 this never opens the chat: pass a tap to
// handleNotificationResponse: or handlePushNotificationActionWithActionIdentifier:.
+ (void)processNotificationWithInfo:(NSDictionary *)info;

// Handles a tap on a SalesIQ notification, for example the notification that launched the app, and
// opens its chat.
+ (void)handleNotificationResponse:(NSDictionary *)info;

+ (BOOL)isMobilistenNotification:(NSDictionary *)info;

+ (void)handleNotificationAction:(NSDictionary *)info response:(NSString *)response;

+ (void)handlePushNotificationActionWithActionIdentifier:(nullable NSString *)actionIdentifier
                                                 userInfo:(NSDictionary *)userInfo
                                             responseText:(nullable NSString *)responseText
                                                completion:(void(^)(void))completion;

@end

NS_ASSUME_NONNULL_END
