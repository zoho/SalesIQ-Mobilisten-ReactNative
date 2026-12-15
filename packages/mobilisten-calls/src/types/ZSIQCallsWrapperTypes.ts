import type { ListenerEvent, Listeners } from './Listener';
import {
  CallComponent,
  SalesIQCallState,
} from '../components/core/SalesIQCall';
import {
  SalesIQConversationAttributes,
  SalesIQConversation,
} from '@react-native-zohosalesiq/mobilisten-core';
import { EmitterSubscription } from 'react-native/Libraries/vendor/emitter/EventEmitter';

/**
 * Represents an error that a callback returns.
 */
export type CallbackError = {
  /** The error code, if there is one. */
  code?: string | number;
  /** The error message that describes the problem. */
  message?: string;
};

export interface ZSIQCallsWrapperTypes {
  /**
   * Initializes the Calls module of the Zoho SalesIQ SDK (Mobilisten) on iOS.
   *
   * Required: Call this method before you call `ZohoSalesIQ.initialize`.
   *
   * On Android, this method has no effect.
   *
   * @platform **iOS**
   */
  initialiseForiOS: () => void;
  /**
   * Checks whether the call feature is turned on.
   * @returns A Promise that resolves to true if the feature is on, or to false otherwise.
   */
  isEnabled: () => Promise<boolean>;

  /**
   * Returns the ID of the active call.
   * @returns A Promise that resolves to the call ID, or to null if no call is active.
   */
  getCurrentCallId: () => Promise<string | null>;

  /**
   * Returns the current state of the call.
   * @returns A Promise that resolves to the current SalesIQCallState, or to null.
   */
  getCurrentCallState: () => Promise<SalesIQCallState | null>;

  /**
   * Shows the call UI in full screen mode.
   */
  enterFullScreenMode: () => void;

  /**
   * Shows the call UI in floating view mode.
   */
  enterFloatingViewMode: () => void;

  /**
   * Sets the title of the call screen, with one title for when operators are online and one for when they are offline.
   * @param onlineTitle The title to show when operators are online.
   * @param offlineTitle The title to show when operators are offline.
   */
  setTitle: (onlineTitle: string | null, offlineTitle: string | null) => void;

  /**
   * Starts a new call or resumes an existing one.
   * @param id The ID of the call to start or resume. This is optional.
   * @param displayActiveCall Whether to show the UI of the active call.
   * @param attributes The attributes of the conversation. This is optional.
   * @returns A Promise that resolves to the SalesIQConversation, or to null.
   */
  start: (
    id?: string | null,
    displayActiveCall?: boolean | null,
    attributes?: SalesIQConversationAttributes | null
  ) => Promise<SalesIQConversation | null>;

  /**
   * Ends the current call.
   * @returns A Promise that resolves to the SalesIQConversation of the ended call, or to null.
   */
  end: () => Promise<SalesIQConversation | null>;

  /**
   * Sets the reply messages for incoming calls on Android.
   * @param messages An array of reply messages.
   */
  setAndroidReplyMessages: (messages: string[]) => void;

  /**
   * Shows or hides a part of the call UI.
   * @param component The part of the call UI to show or hide.
   * @param isVisible Whether to show the part.
   */
  setVisibility: (component: CallComponent, isVisible: boolean) => void;

  /**
   * Returns all the SalesIQ conversations.
   * @returns A Promise that resolves to an array of SalesIQConversation objects.
   */
  getList: () => Promise<SalesIQConversation[]>;

  /**
   * Sets the icon for CallKit, which is the call UI of iOS.
   * @param icon A Base64 string or the asset name of the icon.
   */
  setCallKitIcon: (icon: string) => void;

  /**
   * Turns on VoIP push notifications for calls with the given PushKit token.
   *
   * Note: This works only on iOS. On Android, call notifications arrive through FCM,
   * which you set up with `ZohoSalesIQ.Notification.registerPush`. So this API has no effect on Android.
   *
   * @param token The PushKit VoIP token of the device.
   * @param isTestDevice Whether the device is a test device.
   * @param mode The APNs mode, which is 'sandbox' or 'production'. The default is 'production'.
   */
  enableVoIP: (
    token: string,
    isTestDevice: boolean,
    mode?: 'sandbox' | 'production'
  ) => void;

  /**
   * Handles the payload of an incoming VoIP push notification that arrived through PushKit.
   *
   * Note: This works only on iOS. On Android, this API has no effect, and the promise resolves right away.
   *
   * **Warning: CallKit timing on iOS 13 and later.** When a VoIP push arrives, iOS requires your app to report the incoming call
   * to CallKit **synchronously**. You must report it inside the native PushKit callback,
   * `pushRegistry(_:didReceiveIncomingPushWith:for:completion:)`, before that callback returns.
   * If you call this API from JavaScript when a VoIP push arrives, it is **not guaranteed to meet that deadline**.
   * This is most likely on a **cold start of an app that was closed**, where the React Native runtime takes about one to three seconds to start.
   * That is longer than iOS allows. If the app misses the deadline, iOS **terminates the app**.
   * If it misses the deadline again and again, iOS **stops delivering VoIP pushes** to it.
   *
   * **Recommended:** Handle VoIP natively in your `AppDelegate`, and pass the payload to the SDK there, as
   * the SalesIQ sample app does. This JavaScript API is only a convenience for developers who
   * already have a native bridge from PushKit to JavaScript and understand the timing requirement. **You are responsible
   * for using it correctly and safely.**
   *
   * @param info The payload of the VoIP notification.
   * @returns A promise that resolves when the SDK has processed the notification.
   */
  handleVOIPNotificationAction: (info: Record<string, any>) => Promise<void>;

  /**
   * Adds a listener for call events.
   * @param callback The function that is called with the event data when an event occurs.
   * @returns An EmitterSubscription that you use to manage the listener.
   */
  addListener: (
    callback: (callbackData: Listeners) => void
  ) => EmitterSubscription;

  /**
   * The event types for listeners.
   */
  Event: typeof ListenerEvent;
}
