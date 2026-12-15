import type { ZSIQNotificationTypes } from './../../notification/types/Notification';
import type { ZSIQListenerEventsType } from './../../../types/Listener';
import type { ZSIQWrapperTypes } from './../../../types/ZSIQWrapperTypes';
import type { CallbackError } from '../../../types/ZSIQWrapperTypes';
import type { SalesIQChat } from './SalesIQChat';
import type { SalesIQConversation } from '@react-native-zohosalesiq/mobilisten-core';
import type {
  ChatNotificationPayloadType,
  EndChatDetailsNotificationPayload,
  VisitorHistoryNotificationPayloadType,
  ZSIQNotificationPayloadResult,
} from '../../notification/types/Notification';
import type { ChatListenerEvent } from './Listener';
import type { ChatListeners } from './Listener';
import { EmitterSubscription } from 'react-native';

type OpenChatPayload =
  | ChatNotificationPayloadType['payload']
  | VisitorHistoryNotificationPayloadType['payload']
  | EndChatDetailsNotificationPayload['payload']
  | ZSIQNotificationPayloadResult;

/**
 * Lists the parts of the chat window that you can show or hide with
 * {@link ChatTypes.Chat.setVisibility ZohoSalesIQ.Chat.setVisibility()}. They include the rating, feedback,
 * file sharing, operator image, media capture, and the controls that end or reopen a chat.
 */
export enum ZSIQChatComponent {
  /** The profile image of the operator, which appears beside their messages in the chat window. */
  OPERATOR_IMAGE = 'OPERATOR_IMAGE',
  /** The rating prompt that lets the visitor rate the chat. */
  RATING = 'RATING',
  /** The feedback card that lets the visitor leave feedback after a chat. */
  FEEDBACK = 'FEEDBACK',
  /** The option to take a screenshot in the attachment menu. */
  SCREENSHOT = 'SCREENSHOT',
  /** The pre-chat form, which collects the details of the visitor before the chat starts. */
  PRE_CHAT_FORM = 'PRE_CHAT_FORM',
  /** The visitor name field in the pre-chat form. */
  VISITOR_NAME = 'VISITOR_NAME',
  /** The option to email the chat transcript to the visitor. */
  EMAIL_TRANSCRIPT = 'EMAIL_TRANSCRIPT',
  /** The option to share files in the attachment menu. */
  FILE_SHARE = 'FILE_SHARE',
  /**
   * The combined media capture option in the attachment menu, which includes the camera and the media library.
   * @deprecated Use TAKE_PHOTO, RECORD_VIDEO, or MEDIA_LIBRARY instead.
   */
  MEDIA_CAPTURE = 'MEDIA_CAPTURE',
  /** The option to take a photo with the camera in the attachment menu. */
  TAKE_PHOTO = 'TAKE_PHOTO',
  /** The option to record a video in the attachment menu. */
  RECORD_VIDEO = 'RECORD_VIDEO',
  /** The option to pick from the photo and video library in the attachment menu. */
  MEDIA_LIBRARY = 'MEDIA_LIBRARY',
  /** The control that lets the visitor end the chat. */
  END = 'END',
  /** The control that ends the chat while it waits in the queue. */
  END_WHEN_IN_QUEUE = 'END_WHEN_IN_QUEUE',
  /** The control that ends the chat while a bot handles it. */
  END_WHEN_BOT_CONNECTED = 'END_WHEN_BOT_CONNECTED',
  /** The control that ends the chat while an operator attends it. */
  END_WHEN_OPERATOR_CONNECTED = 'END_WHEN_OPERATOR_CONNECTED',
  /** The control that lets the visitor reopen a closed chat. */
  REOPEN = 'REOPEN',
  /** The voice call option in the chat window. */
  CALL = 'CALL',
  /** The option to share files while a bot handles the chat. */
  FILE_SHARING_WHEN_BOT_CONNECTED = 'FILE_SHARING_WHEN_BOT_CONNECTED',
  /** The option to record a voice note while a bot handles the chat. */
  VOICE_NOTE_WHEN_BOT_CONNECTED = 'VOICE_NOTE_WHEN_BOT_CONNECTED',
}

export interface ChatTypes {
  /**
   * Provides the APIs that control chat in the SDK. With them, you can start conversations, show or hide
   * parts of the chat window, and change titles and messages. You can also handle taps on URLs and
   * listen to chat events.
   */
  Chat: {
    /**
     * Shows or hides a part of the chat window.
     *
     * Note: These settings apply only when the feature is turned on
     *       in your portal settings.
     *
     * @param chatComponent - The part of the chat window. For the parts, see {@link ZSIQChatComponent}.
     * @param visibility - `true` to show the part, or `false` to hide it.
     */
    setVisibility: (
      chatComponent: (typeof ZSIQChatComponent)[keyof typeof ZSIQChatComponent],
      visibility: boolean
    ) => void;

    /**
     * Sets the operator that chats are routed to, by their email address. It matches the native
     * `Chat.setOperatorEmail`.
     *
     * @param operatorMailID - The email address of the operator.
     */
    setOperatorEmail: (operatorMailID: string) => void;

    /**
     * Shows or hides the offline message form when the brand is offline. It matches the
     * native `Chat.showOfflineMessage`.
     *
     * @param visibility - `true` to show the offline message form, or `false` to hide it.
     */
    showOfflineMessage: (visibility: boolean) => void;

    /**
     * Ends the chat with the given ID. It matches the native `Chat.endChat`.
     *
     * @param chatID - The ID of the chat to end.
     * @returns A promise that resolves when the chat ends.
     */
    end: (chatID: string) => Promise<void>;

    /**
     * Returns the image of the operator who attended a chat. It matches the native
     * `Chat.fetchAttenderImage`.
     *
     * @param attenderId - The ID of the operator.
     * @param fetchDefaultImage - `true` to return the default placeholder image when the operator has no custom image.
     * @returns A promise that resolves with the image data of the operator. If the request fails, it rejects with a {@link CallbackError}.
     */
    fetchAttenderImage: (
      attenderId: string,
      fetchDefaultImage: boolean
    ) => Promise<string>;

    /**
     * Controls what happens when the visitor taps a URL in the SDK.
     *
     * By default, the SDK opens the URL. Use this API when you want more control, for example to send a notification or run your own action after the tap.
     *
     * To handle URLs yourself, call `ZohoSalesIQ.Chat.shouldOpenUrl(false)`. The SDK then does not run the default action. You can open the URL later with {@link ZSIQWrapperTypes.sendEvent ZohoSalesIQ.sendEvent}.
     *
     * Note: The {@link ZSIQListenerEventsType.EVENT_HANDLE_URL ZohoSalesIQ.EVENT_HANDLE_URL} event listener runs when the visitor taps a URL, but only when `shouldOpenUrl` is `false`.
     * @param open - `true` to let the SDK open URLs when the visitor taps them, or `false` to handle the taps yourself in the event listener.
     * @returns
     *
     * @see {@link https://www.zoho.com/salesiq/help/developer-section/react-native-sdk-should-open-URL.html}
     */
    shouldOpenUrl: (open: boolean) => void;

    /**
     * Sets how long the feedback card stays after the chat ends.
     * @param enable - A boolean that sets how long the feedback card stays, as the following list describes.
     *
     * @see
     * - *true* - `(Default)` The feedback card stays until the visitor gives feedback.
     * - *false* - The feedback card stays for 24 hours, or until the visitor gives feedback.
     * @returns
     */
    showFeedbackAfterSkip: (enable: boolean) => void;

    /**
     * Sets how long the feedback card stays available after a chat ends.
     * @param durationInSec - How long the feedback card stays available after the chat ends. The native Android and iOS SDKs read this value in minutes.
     * @returns
     */
    showFeedback: (durationInSec: number) => void;

    /**
     * Shows or hides the estimated waiting time in the chat window while the visitor waits for an operator. Pass true to hide the queue time, or false to show it.
     * @param value - `true` to hide the estimated waiting time, or `false` to show it.
     * @returns
     */
    hideQueueTime: (value: boolean) => void;

    /**
     * Opens the SDK UI that matches the data in a notification payload.
     *
     * @param map - The data from the {@link ZSIQNotificationTypes.Notification getPayload} API. It has the information that the SDK needs to find and open the right UI.
     * @returns
     *
     * @see {@link https://www.zoho.com/salesiq/help/developer-section/react-native-sdk-chat-open.html}
     */
    open: (map: OpenChatPayload) => void;

    /**
     * Starts a new chat.
     *
     * @param question - The first question or message of the chat.
     * @param customChatId - A unique ID for the chat session.
     * @param departmentName - The department that the chat is routed to.
     * @param callback - Called with an error, if any, and the new chat, or `null`.
     */
    start: (
      question: string,
      customChatId?: string | null,
      departmentName?: string | null,
      callback?: (error: CallbackError, result: SalesIQChat | null) => void
    ) => void;

    /**
     * Starts a new chat through the trigger that you set up.
     *
     * @param customChatId - A unique ID for the chat session.
     * @param departmentName - The department that the chat is routed to.
     * @param callback - Called with an error, if any, and the new chat, or `null`.
     */
    startWithTrigger: (
      customChatId: string | null,
      departmentName: string | null,
      callback?: (error: CallbackError, result: SalesIQChat | null) => void
    ) => void;

    /**
     * Sets a custom offline message, which appears in the chat window when no operator is available.
     *
     * Note: This works only on iOS. The native Android SDK does not have this API.
     * @param message - The text of the custom offline message.
     */
    setOfflineMessage: (message: string) => void;

    //     /**
    //      *
    //      * @param customAction
    //      * @param customChatId
    //      * @param departmentName
    //      * @param secretField
    //      * @param callback
    //      * @returns
    //      */
    //     initWithTrigger: (
    //       customAction: string,
    //       chatId?: string | null,
    //       departmentName?: string | null,
    //       secretField?: Object | null,
    //       callback?: (error: CallbackError, result: SalesIQChat | null) => void
    //     ) => void;

    /**
     * Sets how long, in seconds, the visitor waits for an operator to pick up the chat.
     * @param seconds - The waiting time, in seconds.
     * @returns
     */
    setWaitingTime: (seconds: number) => void;

    /**
     * Returns the details of the chat with the given ID.
     * @param chatId - The ID of the chat.
     * @param callback - Called with an error, if any, and the details of the chat, or `null`.
     * @returns
     */
    get: (
      chatId: string,
      callback: (error: CallbackError, result: SalesIQChat | null) => void
    ) => void;

    /**
     * Returns the chats of the visitor, with the details of each chat. To get only the chats that have a
     * certain status, pass that status. Leave it out to get every chat.
     *
     * Each chat is a {@link SalesIQConversation} whose `type` is `chat`, so you can read it as a
     * `SalesIQChatConversation`, the same object that the conversation events and data providers receive.
     *
     * @param status - Optional. The status of the chats to return: `ZohoSalesIQ.TYPE_OPEN`, `ZohoSalesIQ.TYPE_WAITING`,
     * `ZohoSalesIQ.TYPE_CONNECTED`, `ZohoSalesIQ.TYPE_ENDED`, `ZohoSalesIQ.TYPE_CLOSED`, or `ZohoSalesIQ.TYPE_MISSED`.
     * @returns A `Promise` that resolves with an array of `SalesIQConversation` objects. The array is empty when the
     * visitor has no chats. If the request fails or the status is not valid, the `Promise` rejects with an `Error`
     * that has a `code` and a `message`.
     */
    getList: (status?: string | null) => Promise<SalesIQConversation[]>;

    /**
     * Sets the title at the top of the chat window, with one title for when operators are online and one for when they are offline.
     * @param online - The title to show when operators are online. Pass `null` to keep the default.
     * @param offline - The title to show when operators are offline. Pass `null` to keep the default.
     */
    setTitle: (online: string | null, offline: string | null) => void;

    /**
     * Fills the message box with a question when the visitor opens the chat window.
     * @param question - The question that fills the message box.
     */
    setQuestion: (question: string) => void;

    // These APIs are not needed for now, will handle if it is needed in future.
    // getDepartments: (callback: (departments: string[]) => void) => void;

    /**
     * Adds a listener for chat events, so that you can follow chat actions of the visitor, such as opening or closing a chat.
     * {@link ChatTypes ZohoSalesIQ.Chat.addListener} calls the callback for each chat action that the visitor takes.
     *
     * The callback receives a {@link SalesIQChat VisitorChat} object, which holds the information about the chat. For its properties, see the {@link https://www.zoho.com/salesiq/help/developer-guides/android-Chat-v4-2-0.html VisitorChat reference}.
     * @param callback - Called with the chat event data each time a chat event is triggered.
     * @returns
     */
    addListener: (
      callback: (callbackData: ChatListeners) => void
    ) => EmitterSubscription;

    /** The {@link ChatListenerEvent} enum, which lists the chat events that {@link addListener} receives in `data.event`. */
    Event: typeof ChatListenerEvent;
  };
}

export type _ZSIQListenerEventsType = ZSIQListenerEventsType;
export type _ZSIQWrapperTypes = ZSIQWrapperTypes;
export type _ZSIQNotificationTypes = ZSIQNotificationTypes;
