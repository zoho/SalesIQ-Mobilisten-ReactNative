import type { SalesIQChat } from '../components/chat/types/SalesIQChat';
import type { ResourceType } from '../components/knowledgebase/types/KnowledgeBase';

/**
 * The names of the events that the SDK sends. Pass a value of this enum to
 * {@link ZSIQWrapperTypes.sendEvent ZohoSalesIQ.sendEvent()}. You can also compare it in a
 * listener callback to find out which event of the SDK was triggered.
 */
export enum ListenerEvent {
  /**
   * Called when the visitor opens the SDK.
   */
  SUPPORT_OPENED = 'EVENT_SUPPORT_OPENED',

  /**
   * Called when the visitor closes the SDK.
   */
  SUPPORT_CLOSED = 'EVENT_SUPPORT_CLOSED',

  /**
   * Called when at least one operator is online.
   */
  OPERATORS_ONLINE = 'EVENT_OPERATORS_ONLINE',

  /**
   * Called when every operator is offline.
   */
  OPERATORS_OFFLINE = 'EVENT_OPERATORS_OFFLINE',

  /**
   * Called when the IP address of the visitor is blocked.
   */
  VISITOR_IPBLOCKED = 'EVENT_VISITOR_IPBLOCKED',

  /**
   * Called when the registration of the visitor fails because of corrupted data
   * or any other error.
   */
  VISITOR_REGISTRATION_FAILURE = 'EVENT_VISITOR_REGISTRATION_FAILURE',

  /**
   * Opens a URL. Send this event followed by a URL, and the SDK opens that URL.
   */
  OPEN_URL = 'EVENT_OPEN_URL',

  /**
   * Completes a chat action as a success or a failure, with or without a message.
   */
  COMPLETE_CHAT_ACTION = 'EVENT_COMPLETE_CHAT_ACTION',

  /**
   * Called when your app should register for push notifications again.
   */
  RE_REGISTER_PUSH = 'RE_REGISTER_PUSH',
}

/**
 * The data that a {@link ZSIQWrapperTypes.addListener ZohoSalesIQ.addListener()} callback
 * receives. It names the event that was triggered and holds the data of the event.
 */
export type Listeners = {
  /** The name of the event that was triggered. */
  event:
    | ListenerEvent.SUPPORT_OPENED
    | ListenerEvent.SUPPORT_CLOSED
    | ListenerEvent.OPERATORS_ONLINE
    | ListenerEvent.OPERATORS_OFFLINE
    | ListenerEvent.VISITOR_REGISTRATION_FAILURE
    | ListenerEvent.VISITOR_IPBLOCKED
    | ListenerEvent.RE_REGISTER_PUSH;
  /** The data of the event. It is `null` for events that have no extra data. */
  body?: null;
};

/**
 * The old map of event name constants for the removed
 * {@link ZSIQWrapperTypes.addEventListener addEventListener()} API. Use the {@link ListenerEvent}
 * enum with the `addListener` API of each module instead.
 * @deprecated
 */
export type ZSIQListenerEventsType = {
  /**
   * Called when the visitor opens the SDK.
   * @deprecated
   */
  EVENT_SUPPORT_OPENED: string;

  /**
   * Called when the visitor closes the SDK.
   * @deprecated
   */
  EVENT_SUPPORT_CLOSED: string;

  /**
   * Called when the IP address of the visitor is blocked.
   * @deprecated
   */
  EVENT_VISITOR_IPBLOCKED: string;

  /**
   * Called when at least one operator is online.
   * @deprecated
   */
  EVENT_OPERATORS_ONLINE: string;

  /**
   * Called when every operator is offline.
   * @deprecated
   */
  EVENT_OPERATORS_OFFLINE: string;

  /**
   * Called when a chat window opens.
   * @deprecated
   */
  EVENT_CHATVIEW_OPENED: string;

  /**
   * Called when a chat window closes.
   * @deprecated
   */
  EVENT_CHATVIEW_CLOSED: string;

  /**
   * Called when a chat starts.
   * @param visitorChat - {@link SalesIQChat}
   * @deprecated
   */
  EVENT_CHAT_OPENED: string;

  /**
   * Called when a chat ends.
   * @param visitorChat - {@link SalesIQChat}
   * @deprecated
   */
  EVENT_CHAT_CLOSED: string;

  /**
   * Called when a chat is reopened.
   * @param visitorChat - {@link SalesIQChat}
   * @deprecated
   */
  EVENT_CHAT_REOPENED: string;

  /**
   * Called when an operator picks up a chat.
   * @param visitorChat - {@link SalesIQChat}
   * @deprecated
   */
  EVENT_CHAT_ATTENDED: string;

  /**
   * Called when a chat is missed.
   * @param visitorChat - {@link SalesIQChat}
   * @deprecated
   */
  EVENT_CHAT_MISSED: string;

  /**
   * Called when the queue position of a waiting chat changes.
   * @param visitorChat - {@link SalesIQChat}
   * @deprecated
   */
  EVENT_CHAT_QUEUE_POSITION_CHANGED: string;

  /**
   * Called when the number of unread messages changes.
   * @deprecated
   */
  EVENT_CHAT_UNREAD_COUNT_CHANGED: string;

  /**
   * Called when the visitor gives feedback.
   * @param visitorChat - {@link SalesIQChat SalesIQChat}
   * @deprecated
   */
  EVENT_FEEDBACK_RECEIVED: string;

  /**
   * Called when the visitor rates a chat.
   * @param visitorChat - {@link SalesIQChat SalesIQChat}
   * @deprecated
   */
  EVENT_RATING_RECEIVED: string;

  /**
   * Called when the visitor taps an action on an operator or bot card, and the chat action needs to run. {@link https://www.zoho.com/salesiq/help/developer-section/react-native-sdk-chatactions-v2.html Learn More}
   * @deprecated
   */
  EVENT_PERFORM_CHATACTION: string;

  /**
   * Called when a custom trigger runs. {@link http://www.zoho.com/salesiq/help/developer-section/react-native-sdk-custom-trigger.html Learn More}
   * @deprecated
   */
  EVENT_CUSTOMTRIGGER: string;
  /**
   * Called when a bot is triggered.
   *
   * Note: This works only on Android.
   * @deprecated
   */
  EVENT_BOT_TRIGGER: string;

  /**
   * Called when the visitor taps a URL in the chat.
   * @param chat - {@link SalesIQChat}
   * @deprecated
   */
  EVENT_HANDLE_URL: string;

  /**
   * Called when the visitor opens a resource.
   * @deprecated
   */
  EVENT_RESOURCE_OPENED: string;

  /**
   * Called when the visitor closes a resource.
   * @deprecated
   */
  EVENT_RESOURCE_CLOSED: string;

  /**
   * Called when the visitor likes a resource.
   * @deprecated
   */
  EVENT_RESOURCE_LIKED: string;

  /**
   * Called when the visitor dislikes a resource.
   * @deprecated
   */
  EVENT_RESOURCE_DISLIKED: string;

  /**
   * Called when your custom launcher needs to be shown or hidden, based on the boolean value of the event.
   * @deprecated
   */
  EVENT_HANDLE_CUSTOM_LAUNCHER_VISIBILITY: string;

  /**
   * Called when the visitor taps a notification.
   * @deprecated
   */
  EVENT_NOTIFICATION_CLICKED: string;
};

/**
 * The properties of the launcher button, which are its mode and the horizontal and vertical edges
 * that it is attached to. Use them to customize the launcher with
 * {@link ZSIQWrapperTypes.setLauncherPropertiesForAndroid ZohoSalesIQ.setLauncherPropertiesForAndroid()}.
 */
export enum LauncherProps {
  /** The static launcher mode, where the launcher stays in a fixed position. */
  MODE_STATIC = 1,
  /** The floating launcher mode, where the visitor can drag the launcher. */
  MODE_FLOATING = 2,
  /** Attaches the launcher to the left edge of the screen. */
  HORIZONTAL_LEFT = 'LAUNCHER_HORIZONTAL_LEFT',
  /** Attaches the launcher to the right edge of the screen. */
  HORIZONTAL_RIGHT = 'LAUNCHER_HORIZONTAL_RIGHT',
  /** Attaches the launcher to the top edge of the screen. */
  VERTICAL_TOP = 'LAUNCHER_VERTICAL_TOP',
  /** Attaches the launcher to the bottom edge of the screen. */
  VERTICAL_BOTTOM = 'LAUNCHER_VERTICAL_BOTTOM',
}

/**
 * The constants on the `ZohoSalesIQ` object for chat status, launcher mode, action source,
 * and resource types.
 */
export interface ZSIQConstantsTypes {
  /** The chat status when the chat is open, but no operator has answered it yet. */
  TYPE_OPEN: string;
  /** The chat status when the chat is waiting in the queue for an operator. */
  TYPE_WAITING: string;
  /** The chat status when the visitor is connected to an operator. */
  TYPE_CONNECTED: string;
  /** The chat status when the conversation has ended. */
  TYPE_ENDED: string;
  /** The chat status when the chat is closed. */
  TYPE_CLOSED: string;
  /** The chat status when the chat is missed, because no operator attended it. */
  TYPE_MISSED: string;

  /**
   * The static launcher mode, where the launcher stays in a fixed position.
   * @deprecated Use {@link LauncherProps.MODE_STATIC} instead.
   */
  LAUNCHER_MODE_STATIC: string;

  /**
   * The floating launcher mode, where the visitor can drag the launcher.
   * @deprecated Use {@link LauncherProps.MODE_FLOATING} instead.
   */
  LAUNCHER_MODE_FLOATING: string;
  /** Identifies whether your app or the SDK manages an action. */
  ActionSource: {
    /**
     * Your app manages the action.
     */
    APP: string;
    /**
     * The SDK manages the action.
     */
    SDK: string;
  };

  /** The resource types of the Knowledge Base. For the types, see {@link ResourceType}. */
  Resource: typeof ResourceType;
}

/** An internal alias that makes {@link SalesIQChat} available in this module. */
export type _SalesIQChat = SalesIQChat;
