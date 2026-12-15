import {Platform} from 'react-native';
import * as Notifications from 'expo-notifications';
import {ZohoSalesIQ} from '@react-native-zohosalesiq/mobilisten';

import {isJsPush, isNativePush} from '../config/push';
import {pushEvent} from '../state/events';
import {showToast} from '../components/ui/Toast';

/**
 * JavaScript push flow via `expo-notifications` (the Expo counterpart of example/scripts/push.ts, which
 * uses `@react-native-firebase/messaging`). Same exports, so the shared App.tsx and Notifications screen
 * work unchanged.
 *
 * Active only when `PUSH_MODE === 'js'` (see config/push.ts). In 'native' mode this is a no-op: the
 * generated `MyFirebaseMessagingService` (Android) / `AppDelegate` code (iOS) forward push to the SDK.
 *
 * Token → SDK: SalesIQ's `Notification.registerPush` expects the **FCM** token on Android and the **APNs**
 * token on iOS. `getDevicePushTokenAsync()` returns exactly that. The Expo push token
 * (`getExpoPushTokenAsync()`, `ExponentPushToken[...]`) is understood only by Expo's push service and
 * cannot be registered with SalesIQ.
 * Message → SDK (Android): every FCM message reaches the background task in scripts/pushBackground.ts,
 * which hands SalesIQ payloads to `Notification.process` so the SDK builds and shows the notification.
 * Tap → SDK (iOS): the response listener below passes a tap or an inline Reply to
 * `Notification.handlePushNotificationAction`, which opens the chat.
 *
 * NOTE: the dev sample registers as a test device (`isTestDevice = true`). Use `false` in production.
 */
const IS_TEST_DEVICE = true;

/** Tag for all JS push logs — grep the Metro console for this to trace the flow. */
const LOG = '[SIQ-Push][JS]';

/** Category of SalesIQ chat notifications on iOS; registering it adds the inline Reply action. */
const CHAT_CATEGORY = 'GRPCHATMSG';

export type PushPayload = Record<string, string>;

/** Keeps only the string values of an object, which is the shape the SDK's payload APIs expect. */
export function stringEntries(input: unknown): PushPayload | undefined {
  if (!input || typeof input !== 'object') {
    return undefined;
  }
  const payload: PushPayload = {};
  for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
    if (typeof value === 'string') {
      payload[key] = value;
    } else if (value !== null && value !== undefined) {
      payload[key] = JSON.stringify(value);
    }
  }
  return Object.keys(payload).length > 0 ? payload : undefined;
}

/**
 * Reads the raw push payload from an expo-notifications notification: the FCM data map on Android
 * (`trigger.remoteMessage.data`), the APNs userInfo on iOS (`trigger.payload`), or `content.data`.
 */
export function extractPushPayload(
  notification: Notifications.Notification,
): PushPayload | undefined {
  const trigger = notification.request.trigger as {
    remoteMessage?: {data?: unknown};
    payload?: unknown;
  } | null;
  return (
    stringEntries(trigger?.remoteMessage?.data) ??
    stringEntries(trigger?.payload) ??
    stringEntries(notification.request.content.data)
  );
}

/** Promise form of `Notification.isSDKMessage`. */
export const isSalesIQPayload = (payload: PushPayload): Promise<boolean> =>
  new Promise(resolve => ZohoSalesIQ.Notification.isSDKMessage(payload, resolve));

/**
 * Forwards one incoming message payload to the SDK if it originated from SalesIQ. Android only in effect:
 * `Notification.process` is a no-op on iOS, where APNs shows the alert itself.
 */
export async function forwardToSalesIQ(
  data: PushPayload | undefined,
  source: string,
): Promise<void> {
  const payload = data ?? {};
  console.log(`${LOG} ${source}: incoming message payload:`, payload);
  const isSDKMessage = await isSalesIQPayload(payload);
  console.log(`${LOG} isSDKMessage →`, isSDKMessage);
  if (isSDKMessage) {
    // Let the SDK build/handle its own chat notification from the payload.
    console.log(`${LOG} SalesIQ message → Notification.process(payload)`);
    ZohoSalesIQ.Notification.process(payload);
    pushEvent('JS_PUSH_FORWARDED', payload, 'notification');
  } else {
    console.log(`${LOG} not a SalesIQ message — left to the host app`);
  }
}

if (isJsPush) {
  // Foreground presentation. SalesIQ messages are shown by the SDK (Android builds the notification in
  // `process`; iOS shows the SDK's in-app banner), so expo-notifications stays silent for them and shows
  // every other notification as usual.
  Notifications.setNotificationHandler({
    handleNotification: async notification => {
      const payload = extractPushPayload(notification);
      const fromSalesIQ = payload ? await isSalesIQPayload(payload) : false;
      const show = !fromSalesIQ;
      return {
        shouldShowBanner: show,
        shouldShowList: show,
        shouldPlaySound: show,
        shouldSetBadge: false,
      };
    },
  });
}

/**
 * Returns the real device push token for the current platform in 'js' mode (APNs on iOS, FCM on Android),
 * or `null` in 'native' mode (where the token is owned by the native layer). Used by the Notifications
 * screen to display the live token instead of a pasted one.
 */
export async function getJsPushToken(): Promise<string | null> {
  if (!isJsPush) {
    return null;
  }
  const token = await Notifications.getDevicePushTokenAsync();
  const value = String(token.data);
  console.log(`${LOG} getJsPushToken (${Platform.OS === 'ios' ? 'APNs' : 'FCM'}) →`, value);
  return value;
}

/** Responses already forwarded, so the launch response and the live listener never handle one twice. */
const handledResponses = new Set<string>();

/**
 * A tap, or the inline Reply, on a notification. On iOS a SalesIQ response goes to
 * `handlePushNotificationAction` (a tap opens the chat, Reply sends the text). On Android the SDK built the
 * notification in `process` and handles its tap itself, so nothing is forwarded.
 */
function handleNotificationResponse(response: Notifications.NotificationResponse): void {
  const id = response.notification.request.identifier;
  if (handledResponses.has(id)) {
    return;
  }
  handledResponses.add(id);

  const payload = extractPushPayload(response.notification);
  console.log(`${LOG} notification response (action=${response.actionIdentifier}):`, payload);
  if (!payload || Platform.OS !== 'ios') {
    return;
  }
  isSalesIQPayload(payload).then(isSDKMessage => {
    if (!isSDKMessage) {
      return;
    }
    // A null action identifier is a tap on the notification itself.
    const action =
      response.actionIdentifier === Notifications.DEFAULT_ACTION_IDENTIFIER
        ? null
        : response.actionIdentifier;
    ZohoSalesIQ.Notification.handlePushNotificationAction(action, payload, response.userText ?? null)
      .then(() => pushEvent('JS_PUSH_TAP_HANDLED', {...payload, action: action ?? 'tap'}, 'notification'))
      .catch(error => console.log(`${LOG} handlePushNotificationAction failed:`, error));
  });
}

/**
 * Wires the JS push flow. Call once after `ZohoSalesIQ.initialize(...)` succeeds.
 * Returns a cleanup function that removes the token/response listeners.
 */
export function setupJsPush(): () => void {
  if (!isJsPush) {
    return () => {};
  }

  console.log(`${LOG} setupJsPush() starting on ${Platform.OS} (js mode, expo-notifications)`);
  const subscriptions: Array<{remove: () => void}> = [];

  const registerToken = (token: string, origin: string): void => {
    console.log(`${LOG} ${origin}: registerPush(token, isTestDevice=${IS_TEST_DEVICE})`);
    ZohoSalesIQ.Notification.registerPush(token, IS_TEST_DEVICE);
    // Surface that the JS path handled the token, so the flow is verifiable at a glance.
    const preview = token.length > 14 ? `${token.slice(0, 14)}…` : token;
    showToast(`Push token received (JS) → registered · ${preview}`, 'success');
    pushEvent('JS_PUSH_TOKEN_REGISTERED', {source: 'js', token}, 'notification');
  };

  (async () => {
    try {
      if (Platform.OS === 'ios') {
        // The Reply action of SalesIQ chat notifications (the bare AppDelegate registers the same category).
        await Notifications.setNotificationCategoryAsync(CHAT_CATEGORY, [
          {
            identifier: 'Reply',
            buttonTitle: 'Reply',
            textInput: {submitButtonTitle: 'Send', placeholder: 'Message'},
            options: {opensAppToForeground: false},
          },
        ]);
      }
      const {granted} = await Notifications.requestPermissionsAsync();
      console.log(`${LOG} requestPermissions granted=${granted}`);
      if (!granted) {
        console.log(`${LOG} permission not granted — nothing registered`);
        return;
      }
      const token = await Notifications.getDevicePushTokenAsync();
      registerToken(String(token.data), 'getDevicePushTokenAsync');
    } catch (error) {
      console.log(`${LOG} token registration failed:`, error);
    }
  })();

  // Token rotation.
  subscriptions.push(
    Notifications.addPushTokenListener(token =>
      registerToken(String(token.data), 'addPushTokenListener'),
    ),
  );

  // Taps and inline replies while the app runs, plus the response that launched the app.
  subscriptions.push(Notifications.addNotificationResponseReceivedListener(handleNotificationResponse));
  Notifications.getLastNotificationResponseAsync()
    .then(response => {
      if (response) {
        handleNotificationResponse(response);
      }
    })
    .catch(error => console.log(`${LOG} getLastNotificationResponseAsync failed:`, error));

  return () => subscriptions.forEach(subscription => subscription.remove());
}

/**
 * Native-mode counterpart to the JS token toast. Call once after init. In 'native' mode the generated FCM
 * service (Android) / AppDelegate code (iOS) receive and register the token with the SDK, so the JS layer
 * never sees the token value — this just surfaces, once, that the native path is the one handling push.
 * No-op in 'js' mode (there the real token toast fires from setupJsPush instead).
 */
export function announceNativePush(): void {
  if (!isNativePush) {
    return;
  }
  console.log(
    `${LOG} native mode — token is received & registered by the generated FCM service (Android) / ` +
      `AppDelegate (iOS); see plugins/withSalesIQPush.js. Check the native logs ([SIQ-Push] in Xcode/logcat).`,
  );
  showToast('Native push active → token registered by the SDK (FCM service / AppDelegate)', 'success');
  pushEvent('NATIVE_PUSH_ACTIVE', {source: 'native'}, 'notification');
}
