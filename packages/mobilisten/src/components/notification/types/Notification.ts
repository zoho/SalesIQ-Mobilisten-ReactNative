import { EmitterSubscription } from 'react-native';
import type {
  NotificationListenerEvent,
  NotificationListener,
} from './Listener';

/** The department of a chat, end chat, or call notification payload. */
export interface SalesIQNotificationPayloadDepartment {
  /** The unique ID of the department. */
  id?: string;
  /** The name of the department. */
  name?: string;
}

/** The details of a chat message notification, like the native Android `SalesIQNotificationPayload.Chat`. */
export interface SalesIQNotificationPayloadChat {
  /** The text of the message. */
  message?: string;
  /** The ID of the sender on the other end of the chat, usually the operator or bot. */
  userId?: string;
  /** The ID of the chat or conversation. */
  chatId?: string;
  /** The display name of the sender of the message. */
  senderName?: string;
  /** The unique ID of the previous message. */
  previousMessageUID?: string;
  /** The unique ID of the message. */
  messageUID?: string;
  /** The ID of the sender of the message. */
  sender?: string;
  /** The title of the notification. */
  title?: string;
  /** The department of the chat. */
  department?: SalesIQNotificationPayloadDepartment;
}

/** The details of a notification that your team sends to a previous visitor from the visitor history in SalesIQ, such as a new chat or a campaign. It can carry a title, a message, an image, and a link to open. */
export interface SalesIQNotificationPayloadVisitorHistory {
  /** The path of the notification image. */
  imagePath?: string;
  /** The link that the notification opens. */
  targetLink?: string;
  /** The title of the notification. */
  title?: string;
  /** The text of the message. */
  message?: string;
}

/** The details of a notification about an ended chat, like the native Android `SalesIQNotificationPayload.EndChatDetails`. */
export interface SalesIQNotificationPayloadEndChatDetails {
  /** The text of the message. */
  message?: string;
  /** The ID of the operator or bot on the other end of the chat. */
  userId?: string;
  /** The ID of the chat or conversation. */
  chatId?: string;
  /** The title of the notification. */
  title?: string;
  /** The department of the chat. */
  department?: SalesIQNotificationPayloadDepartment;
}

/** The call event that a call notification is about, like the native Android `SalesIQNotificationPayload.Call.Operation`. */
export enum SalesIQNotificationPayloadCallOperation {
  /** An incoming call. */
  INCOMING = 'INCOMING',
  /** A missed call. */
  MISS = 'MISS',
  /** A canceled call. */
  CANCEL = 'CANCEL',
}

/** The details of a call notification, like the native Android `SalesIQNotificationPayload.Call`. This works only on Android. */
export interface SalesIQNotificationPayloadCall {
  /** The text content of the notification. */
  content?: string;
  /** The ID of the operator on the other end of the call. */
  userId?: string;
  /** The name of the operator on the other end of the call. */
  userName?: string;
  /** The ID of the chat or conversation. */
  chatId?: string;
  /** The title of the notification. */
  title?: string;
  /** The call event that this notification is about. */
  operation: SalesIQNotificationPayloadCallOperation;
  /** The department of the call. */
  department?: SalesIQNotificationPayloadDepartment;
}

/** The parsed SalesIQ push payload of a chat message notification. */
export type ChatNotificationPayloadType = {
  /** The value that marks this as a chat notification. */
  type: 'chat';
  /** The details of the chat notification. */
  payload: SalesIQNotificationPayloadChat;
};

/** The SalesIQ push payload of a notification that your team sends to a previous visitor from the visitor history, such as a new chat or a campaign. */
export type VisitorHistoryNotificationPayloadType = {
  /** The value that marks this as a visitor history notification. */
  type: 'visitorHistory';
  /** The details of the visitor history notification. */
  payload: SalesIQNotificationPayloadVisitorHistory;
};

/** The parsed SalesIQ push payload of a notification with the details of an ended chat. */
export type EndChatDetailsNotificationPayload = {
  /** The value that marks this as an end chat details notification. */
  type: 'endChatDetails';
  /** The details of the end chat notification. */
  payload: SalesIQNotificationPayloadEndChatDetails;
};

/** The parsed SalesIQ push payload of a call notification. This works only on Android. */
export type CallDetailsNotificationPayload = {
  /** The value that marks this as a call notification. */
  type: 'call';
  /** The details of the call notification. */
  payload: SalesIQNotificationPayloadCall;
};

/** Any of the parsed SalesIQ push payloads that {@link ZSIQNotificationTypes.Notification.getPayload getPayload} returns. */
export type ZSIQNotificationPayloadResult =
  | ChatNotificationPayloadType
  | VisitorHistoryNotificationPayloadType
  | EndChatDetailsNotificationPayload
  | CallDetailsNotificationPayload;

export interface ZSIQNotificationTypes {
  /** Provides the APIs for SalesIQ push notifications and in-app notifications. With them, you can register the device, parse payloads, and handle taps. */
  Notification: {
    /**
     * Registers the device with its FCM token, so that it receives push notifications from SalesIQ.
     *
     *
     * @param token - The FCM token that the device received from Firebase.
     * @param isTestDevice - `true` to register the device as a test device, or `false` otherwise.
     *
     * Note:
     *
     * 1. In production, isTestDevice must be false.
     * 2. Call this API in the onTokenRefresh() method.
     * @returns
     */
    registerPush: (token: string, isTestDevice: boolean) => void;

    /**
     * Unregisters the device, so that it stops receiving push notifications from SalesIQ.
     * It uses the token that you passed to {@link registerPush} earlier.
     * @returns A promise that resolves when the device is unregistered.
     */
    disablePush: () => Promise<void>;

    /**
     * Checks whether a push notification that the device received came from SalesIQ.
     *
     *
     * @param map - The data payload of the push message from Firebase.
     * @param callback - Called with `true` if the push notification came from SalesIQ, or with `false` otherwise.
     * @returns
     */
    isSDKMessage: (
      map?: object,
      callback?: (isSDKMessage: boolean) => void
    ) => void;

    /**
     * Processes a push message and shows a notification if the message came from SalesIQ.
     *
     * **Android only.** On iOS, this method **has no effect**. SalesIQ sends push notifications directly through APNs, not FCM.
     * The native `AppDelegate` receives and processes them, never JavaScript. If you call
     * `process` there, the push is processed twice. To read a payload, use `isSDKMessage` or `getPayload`.
     * On iOS, let the native layer show the notification.
     * @param map - The data payload of the push message from Firebase, on Android.
     * @returns
     */
    process: (map?: object) => void;

    /**
     * Turns the data object of a Firebase push message into a typed SalesIQNotificationPayload. Use this API when you build the notifications yourself.
     *
     * Call this API in the onMessage() method of Firebase.
     * @param map - The data payload of the push message from Firebase.
     * @param callback - Called with the parsed SalesIQ notification payload.
     * @returns
     *
     * @see https://www.zoho.com/salesiq/help/developer-section/react-native-sdk-notification.html
     */
    getPayload: (
      map?: object,
      callback?: (result: ZSIQNotificationPayloadResult) => void
    ) => void;

    /**
     * Sets whether your app or the SDK handles a tap on a notification.
     *
     * If you set ACTION_SOURCE.APP, taps on SDK notifications go to your EVENT_NOTIFICATION_CLICKED listeners.
     * @param actionSource - `ACTION_SOURCE.APP` if your app handles taps on notifications, or `ACTION_SOURCE.SDK` if the SDK handles them.
     * @returns
     */
    setActionSource: (actionSource: string) => void;

    /**
     * Returns the current badge count, which is the total number of unread messages in all
     * conversations.
     *
     * @returns A Promise that resolves to the badge count.
     */
    getBadgeCount: () => Promise<number>;

    /**
     * Turns in-app notifications on or off. It works like the native `Notification.enableInApp` and
     * `Notification.disableInApp` APIs.
     *
     * @param enabled - `true` to turn on in-app notifications, or `false` to turn them off.
     */
    enableInAppNotification: (enabled: boolean) => void;

    /**
     * Handles the visitor's response to a SalesIQ push notification on iOS. A tap on the
     * notification opens the chat, and the `Reply`, `Accept`, and `Decline` actions run the matching
     * SDK action. It works like the native `ZohoSalesIQ.handlePushNotificationAction` on iOS.
     *
     * From Mobilisten 11.1.0, the iOS SDK opens the chat only for a tap that reaches this API or
     * `handleNotificationResponse`. `processNotificationWithInfo` handles a delivered notification only.
     * Most apps call the native `RNZSIQNotifications` helpers from the `AppDelegate` instead, because
     * iOS delivers SalesIQ notifications to native code. Use this API when your app receives the
     * notification response in JavaScript.
     *
     * **iOS only.** On Android, the SDK handles taps itself, so this API does nothing and resolves.
     *
     * @param actionIdentifier - The identifier of the action that the visitor chose, such as `Reply`,
     *   `Accept`, or `Decline`. Pass `null`, or the default action identifier, for a tap on the
     *   notification itself.
     * @param userInfo - The payload of the notification.
     * @param responseText - The text that the visitor typed, for the `Reply` action. This is optional.
     * @returns A promise that resolves when the SDK has handled the action.
     */
    handlePushNotificationAction: (
      actionIdentifier: string | null,
      userInfo: object,
      responseText?: string | null
    ) => Promise<void>;

    /**
     * Adds a listener that is called each time a notification event is triggered.
     * @param callback - Called with the notification event data each time a notification event is triggered.
     * @returns
     */
    addListener: (
      callback: (callbackData: NotificationListener) => void
    ) => EmitterSubscription;

    /** The {@link NotificationListenerEvent} enum, which lists the notification events that {@link addListener} receives. */
    Event: typeof NotificationListenerEvent;
  };
}
