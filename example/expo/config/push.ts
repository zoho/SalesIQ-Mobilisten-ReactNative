/**
 * Push-notification integration mode for the Expo sample app.
 *
 * Same exports as example/config/push.ts, so the shared screens work unchanged. The two modes map onto
 * Expo like this:
 *
 *  - 'native' — a config plugin (plugins/withSalesIQPush.js) generates the native code the bare sample
 *      ships by hand:
 *      Android: `MyFirebaseMessagingService` → `RNZohoSalesIQ.handleNotification` / `enablePush`
 *      iOS:     `AppDelegate` → `RNZSIQNotifications.enablePush` / `handlePushNotificationAction`
 *
 *  - 'js' — `expo-notifications` receives push in JavaScript and the app forwards to the SDK through the
 *      TypeScript APIs:
 *      token:    `Notifications.getDevicePushTokenAsync()` (the FCM / APNs token, never the Expo push token)
 *                → `ZohoSalesIQ.Notification.registerPush`
 *      Android:  background task (scripts/pushBackground.ts) → `Notification.isSDKMessage` → `Notification.process`
 *      iOS:      `addNotificationResponseReceivedListener` → `Notification.handlePushNotificationAction`
 *
 * IMPORTANT — the config plugin reads PUSH_MODE from this file at prebuild time and generates the matching
 * native project (service + manifest entry on Android, `SIQPushMode` in Info.plist on iOS). After changing
 * it run `yarn prebuild`; `yarn android` / `yarn ios` do that for you when the native project is stale.
 *
 * Platform notes:
 *  - iOS VoIP (PushKit) push for calls always runs natively, in both modes.
 *  - In 'js' mode `expo-notifications` owns the iOS notification delegate, so the AppDelegate adds VoIP only.
 *    (The bare sample handles iOS chat push natively in both of its modes.)
 */
export type PushMode = 'native' | 'js';

/**
 * The active push integration mode. (`as PushMode` keeps the type the union rather than narrowing to the
 * literal, so both derived flags below compile whichever value is set.)
 */
export const PUSH_MODE = 'js' as PushMode;

/** Whether the sample should wire the JavaScript (`expo-notifications`) push flow. */
export const isJsPush = PUSH_MODE === 'js';

/** Whether the sample relies on the generated FCM service / AppDelegate code to forward push to the SDK. */
export const isNativePush = PUSH_MODE === 'native';

/** Name of the JavaScript push library, shown on the Notifications screen when `PUSH_MODE === 'js'`. */
export const JS_PUSH_PROVIDER = 'expo-notifications';
