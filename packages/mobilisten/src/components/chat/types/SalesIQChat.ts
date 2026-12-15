/**
 * The status of a chat.
 *
 * - `WAITING`: The chat is waiting in the queue for an operator.
 * - `CONNECTED`: An operator is attending the chat.
 * - `MISSED`: No operator answered, so the chat was missed.
 * - `CLOSED`: The chat has ended.
 * - `TRIGGERED`: A trigger started the chat, which makes it a proactive chat.
 * - `PROACTIVE`: The chat is proactive, which means that an operator started it.
 */
type ChatStatus =
  | 'WAITING'
  | 'CONNECTED'
  | 'MISSED'
  | 'CLOSED'
  | 'WAITING'
  | 'TRIGGERED'
  | 'PROACTIVE';

/**
 * Represents a current or past chat of the visitor, with its latest state.
 *
 * It matches the native `VisitorChat` model on Android.
 */
export interface SalesIQChat {
  /** The unique ID of the chat. */
  id?: string;
  /** The custom conversation ID that was passed when the chat started, for example an order ID, if there is one. */
  customConversationId?: string;
  /** The number of unread messages in the chat. */
  unreadCount?: number;
  /** Whether a bot is handling the chat now. */
  isBotAttender?: boolean;
  /** The current position of the chat while it waits in the queue for an operator. */
  queuePosition?: number;
  /** The first question of the visitor, which started the chat. */
  question?: string;
  /** The name of the department that handles the chat. */
  departmentName?: string;
  /** The current status of the chat. */
  status?: ChatStatus;
  /** The text of the latest message in the chat. */
  lastMessage?: string;
  /** The display name of the sender of the latest message. */
  lastMessageSender?: string;
  /** The time of the latest message. */
  lastMessageTime?: string;
  /** The latest message in the chat, with all its details. */
  recentMessage?: {
    /** The text of the message. */
    text?: string;
    /** The display name of the sender of the message. */
    sender?: string;
    /** The time when the message was sent. */
    time?: string;
    /** Whether the message has been read. */
    is_read?: string;
    /** The file attached to the message, if there is one. */
    file?: {
      /** The name of the file. */
      name?: string;
      /** The MIME type of the file. */
      content_type?: string;
      /** The comment or caption of the file. */
      comment?: string;
      /** The size of the file, in bytes. */
      size?: string;
    };
  };
  /** The display name of the operator who handles the chat. */
  attenderName?: string;
  /** The unique ID of the operator who handles the chat. */
  attenderID?: string;
  /** The email address of the operator who handles the chat. */
  attenderEmail?: string;
  /** The feedback message that the visitor left for the chat. */
  feedback?: string;
  /** The rating that the visitor gave the chat, for example `"sad"`, `"neutral"`, or `"happy"`. */
  rating?: string;
}
