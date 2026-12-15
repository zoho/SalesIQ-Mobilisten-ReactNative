/**
 * Push-notification integration mode for the Swift Package Manager sample app.
 *
 * This file has the same exports as `example/react-native/config/push.ts`, so the shared screens compile
 * unchanged. This sample has no Firebase, so there is no JavaScript push flow and the mode is always
 * 'native':
 *
 *   iOS:     `AppDelegate.swift` receives the APNs and VoIP tokens and the pushes, and forwards them to
 *            the SDK through `RNZSIQNotifications` and `RNZSIQCallsNotifications`.
 *   Android: no push service is set up, because SalesIQ delivers Android push through Firebase Cloud
 *            Messaging. The Notifications screen's token field still calls `registerPush` by hand.
 *
 * For Android push and for the JavaScript push flow, see `example/react-native/` or `example/expo/`.
 */
export type PushMode = 'native' | 'js';

/** The active push integration mode. Always 'native' in this sample. */
export const PUSH_MODE = 'native' as PushMode;

/** Whether the sample wires a JavaScript push flow. Always false here. */
export const isJsPush = PUSH_MODE === 'js';

/** Whether the sample relies on the native layer (the iOS AppDelegate) to forward push to the SDK. */
export const isNativePush = PUSH_MODE === 'native';

/** Name of the JavaScript push library shown on the Notifications screen in 'js' mode. Unused here. */
export const JS_PUSH_PROVIDER = 'none';
