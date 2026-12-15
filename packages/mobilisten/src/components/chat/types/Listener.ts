import type { SalesIQChat } from './SalesIQChat';

interface ChatAction {
  /** The unique ID of this instance of the chat action. */
  uuid: string;
  /** The ID of the message element that has the action. */
  elementID: string;
  /** The label that the action shows. */
  label: string;
  /** The internal name of the chat action. */
  name: string;
  /** The name of the action in your app that runs when the visitor performs the action. */
  clientActionName: string;
}

interface CommonChatEventPayload {
  /** The chat event that this data is about. */
  event:
    | ChatListenerEvent.CHAT_OPENED
    | ChatListenerEvent.CHAT_ATTENDED
    | ChatListenerEvent.CHAT_CLOSED
    | ChatListenerEvent.FEEDBACK_RECEIVED
    | ChatListenerEvent.CHAT_MISSED
    | ChatListenerEvent.CHAT_QUEUE_POSITION_CHANGED
    | ChatListenerEvent.RATING_RECEIVED
    | ChatListenerEvent.CHAT_REOPENED
    | ChatListenerEvent.CHAT_EXPIRED;
  /** The chat that the event is about. */
  body: SalesIQChat;
}

interface ChatViewEventPayload {
  /** Whether the chat window opened or closed. */
  event:
    | ChatListenerEvent.CHAT_VIEW_CLOSED
    | ChatListenerEvent.CHAT_VIEW_OPENED;
  /** The chat window of the event, identified by its optional chat ID. */
  body: { id?: string };
}

/**
 * The data that `ZohoSalesIQ.Chat.addListener()` receives. Its `event` field names the
 * {@link ChatListenerEvent}, and its `body` field holds the data of that event.
 */
export type ChatListeners =
  | CommonChatEventPayload
  | {
      /** Triggered when the number of unread messages of the visitor changes. */
      event: ChatListenerEvent.CHAT_UNREAD_COUNT_CHANGED;
      /** The new number of unread messages. */
      body: { count: number };
    }
  | {
      /** Triggered when the visitor taps an action on an operator or bot card, and the chat action needs to run. */
      event: ChatListenerEvent.PERFORM_CHATACTION;
      /** The chat action to perform. */
      body: ChatAction;
    }
  | {
      /** Triggered when a custom trigger runs. */
      event: ChatListenerEvent.CUSTOM_TRIGGER;
      /** The name of the trigger that ran, and the chat information of the visitor. */
      body: {
        /** The name of the custom trigger that ran. */
        triggerName: string;
        /** Information about the visitor that the trigger ran for. */
        visitorInformation: SalesIQChat;
      };
    }
  | {
      /** Triggered when a bot is triggered. This works only on Android. */
      event: ChatListenerEvent.BOT_TRIGGER;
      /** This event has no data. */
      body?: null;
    }
  | ChatViewEventPayload
  | {
      /** Triggered when the visitor taps a URL in the chat, and you chose to handle URLs yourself. */
      event: ChatListenerEvent.HANDLE_URL;
      /** The URL that the visitor tapped, and the chat that it came from. */
      body: {
        /** The URL that the visitor tapped. */
        url: string;
        /** The chat where the visitor tapped the URL. */
        chat: SalesIQChat;
      };
    };

/**
 * Lists the chat events that `ZohoSalesIQ.Chat.addListener()` receives in the `event` field
 * of its data.
 */
export enum ChatListenerEvent {
  /**
   * Called when an operator picks up a chat.
   */
  CHAT_ATTENDED = 'EVENT_CHAT_ATTENDED',

  /**
   * Called when a chat ends.
   */
  CHAT_CLOSED = 'EVENT_CHAT_CLOSED',

  /**
   * Called when the visitor gives feedback.
   */
  FEEDBACK_RECEIVED = 'EVENT_FEEDBACK_RECEIVED',

  /**
   * Called when a chat is missed.
   */
  CHAT_MISSED = 'EVENT_CHAT_MISSED',

  /**
   * Called when a chat starts.
   */
  CHAT_OPENED = 'EVENT_CHAT_OPENED',

  /**
   * Called when the queue position of a waiting chat changes.
   */
  CHAT_QUEUE_POSITION_CHANGED = 'EVENT_CHAT_QUEUE_POSITION_CHANGED',

  /**
   * Called when the visitor rates a chat.
   */
  RATING_RECEIVED = 'EVENT_RATING_RECEIVED',

  /**
   * Called when a chat is reopened.
   */
  CHAT_REOPENED = 'EVENT_CHAT_REOPENED',

  /**
   * Called when the number of unread messages changes.
   */
  CHAT_UNREAD_COUNT_CHANGED = 'EVENT_CHAT_UNREAD_COUNT_CHANGED',

  /**
   * Called when the visitor taps a URL in the chat.
   */
  HANDLE_URL = 'EVENT_HANDLE_URL',

  /**
   * Called when the visitor taps an action on an operator or bot card, and the chat action needs to run. {@link https://www.zoho.com/salesiq/help/developer-section/react-native-sdk-chatactions-v2.html Learn More}
   */
  PERFORM_CHATACTION = 'EVENT_PERFORM_CHATACTION',

  /**
   * Called when a chat window closes.
   */
  CHAT_VIEW_CLOSED = 'EVENT_CHATVIEW_CLOSED',

  /**
   * Called when a chat window opens.
   */
  CHAT_VIEW_OPENED = 'EVENT_CHATVIEW_OPENED',

  /**
   * Called when a custom trigger runs. {@link http://www.zoho.com/salesiq/help/developer-section/react-native-sdk-custom-trigger.html Learn More}
   */
  CUSTOM_TRIGGER = 'EVENT_CUSTOMTRIGGER',

  /**
   * Called when a bot is triggered.
   *
   * Note: This works only on Android.
   */
  BOT_TRIGGER = 'EVENT_BOT_TRIGGER',

  /**
   * Called when a chat that a trigger started has expired.
   */
  CHAT_EXPIRED = 'EVENT_CHAT_EXPIRED',
}
