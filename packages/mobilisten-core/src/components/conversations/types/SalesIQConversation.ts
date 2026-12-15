/* ================================================================
 *  Zoho SalesIQ – React Native / TypeScript model layer
 * ================================================================ */

/* ----------  Enums  ---------- */
/**
 * The status of the media session of a conversation, which is a voice call.
 */
export enum MediaStatus {
  /** The call ended normally. */
  ENDED = 'ENDED',
  /** The call was not answered. */
  MISSED = 'MISSED',
  /** The call was canceled before anyone answered it. */
  CANCELLED = 'CANCELLED',
  /** The call is active, and both sides are connected. */
  CONNECTED = 'CONNECTED',
  /** The other side is invited to join the call. */
  INVITED = 'INVITED',
  /** The call has started, but no one is invited yet and no one has answered. */
  INITIATED = 'INITIATED',
  /** The call invitation was accepted. */
  ACCEPTED = 'ACCEPTED',
  /** The call was rejected. This works only on iOS. The Android SDK has no such status. */
  REJECTED = 'REJECTED',
}

/**
 * Identifies who took an action on a media session or a conversation.
 */
export enum UserType {
  /** The visitor in the conversation. */
  VISITOR = 'VISITOR',
  /** The operator who handles the conversation. */
  OPERATOR = 'OPERATOR',
}

/**
 * The status of a {@link SalesIQChatConversation}.
 */
export enum ChatStatus {
  /** The chat is waiting in the queue for an operator. */
  WAITING = 'WAITING',
  /** An operator is attending the chat. */
  CONNECTED = 'CONNECTED',
  /** No operator answered, so the chat was missed. */
  MISSED = 'MISSED',
  /** The chat has ended. */
  CLOSED = 'CLOSED',
  /** A trigger started the chat. */
  TRIGGERED = 'TRIGGERED',
  /** The chat is proactive, which means that an operator started it. */
  PROACTIVE = 'PROACTIVE',
}

/**
 * The status of a {@link SalesIQCallConversation}.
 */
export enum CallStatus {
  /** The call is waiting to be answered. */
  WAITING = 'WAITING',
  /** The call is active. */
  CONNECTED = 'CONNECTED',
  /** The call was not answered. */
  MISSED = 'MISSED',
  /** The call has ended. */
  CLOSED = 'CLOSED',
}

/**
 * The delivery status of a {@link SalesIQMessage}.
 */
export enum MessageStatus {
  /** The SDK is sending the message to the server. */
  SENDING = 'SENDING',
  /** The SDK is uploading a file attachment. */
  UPLOADING = 'UPLOADING',
  /** The message reached the server. */
  SENT = 'SENT',
  /** The message could not be sent. */
  FAILED = 'FAILED',
}

/* ----------  Helpers  ---------- */
function parseEnum<T>(enumObj: any, value: any): T | undefined {
  if (value && Object.values(enumObj).includes(value)) {
    return value as T;
  }
  return undefined;
}

/* ----------  File  ---------- */
/**
 * A file attached to a {@link SalesIQMessage}.
 */
export class SalesIQFile {
  /** The name of the file. */
  name?: string;
  /** The MIME type of the file. */
  contentType?: string;
  /** The comment or caption that was sent with the file. */
  comment?: string;
  /** The size of the file, in bytes. */
  size?: number;

  constructor(data: any = {}) {
    this.name = data.name;
    this.contentType = data.contentType;
    this.comment = data.comment;
    this.size = data.size;
  }
}

/* ----------  Media  ---------- */
/**
 * Represents the media session of a conversation, which is a voice call.
 */
export class SalesIQMedia {
  /** The unique ID that the server gives the media session. */
  id?: string;
  /** The time when the call ended, in milliseconds since the epoch. It is `undefined` if the call is still active. */
  endTime?: number;
  /** Whether the {@link UserType.VISITOR} or the {@link UserType.OPERATOR} started the call. */
  initiatedBy?: UserType;
  /** The time when the call was answered, in milliseconds since the epoch. */
  pickupTime?: number;
  /** The time when the call was fully connected, in milliseconds since the epoch. */
  connectedTime?: number;
  /** The current status of the media session. */
  status?: MediaStatus;
  /** Who ended the call, which is the {@link UserType.VISITOR} or the {@link UserType.OPERATOR}. */
  endedBy?: UserType;
  /** The media type, for example `"audio"`. */
  type?: string;
  /** The time when the media session was created, in milliseconds since the epoch. */
  createdTime?: number;

  constructor(data: any = {}) {
    this.id = data.id;
    this.endTime = data.endTime;
    this.initiatedBy = parseEnum<UserType>(UserType, data.initiatedBy);
    this.pickupTime = data.pickupTime;
    this.connectedTime = data.connectedTime;
    this.status = parseEnum<MediaStatus>(MediaStatus, data.status);
    this.endedBy = parseEnum<UserType>(UserType, data.endedBy);
    this.type = data.type;
    this.createdTime = data.createdTime;
  }
}

/* ----------  Message  ---------- */
/**
 * Represents one message in a conversation.
 */
export class SalesIQMessage {
  /** The display name of the sender of the message. */
  sender?: string;
  /** The plain text of the message. It can be empty when the message has only a file. */
  text?: string;
  /** The type of the message, for example `"msg"` or `"file"`. This works only on Android. */
  type?: string;
  /** The unique ID of the sender. */
  senderId?: string;
  /** The server time of the message, in milliseconds since the epoch. */
  time?: number;
  /** Whether the recipient has read the message. */
  isRead: boolean = false;
  /** Whether the visitor sent this message. */
  sentByVisitor: boolean = false;
  /** The attached file, if this is a file message. */
  file?: SalesIQFile;
  /** The current delivery status of this message. */
  status?: MessageStatus;

  constructor(data: any = {}) {
    this.sender = data.sender;
    this.text = data.text;
    this.type = data.type;
    this.senderId = data.senderId ?? data._senderId; // handle both
    this.time = data.time;
    this.isRead = data.isRead ?? false;
    this.sentByVisitor = data.sentByVisitor ?? false;
    this.file = data.file ? new SalesIQFile(data.file) : undefined;
    this.status = parseEnum<MessageStatus>(MessageStatus, data.status);
  }
}

/* ----------  Abstract conversation  ---------- */
/**
 * Represents a SalesIQ conversation, which can be a chat or a call. It is the base type of all conversations.
 *
 * Data provider callbacks and event listeners receive it, so that your app knows which
 * conversation an event or data request belongs to. To build the specific subtype from raw data,
 * use {@link parseConversation}.
 *
 * @see SalesIQChatConversation
 * @see SalesIQCallConversation
 */
export class SalesIQConversation {
  /** The kind of conversation, for example `"chat"` or `"call"`. */
  type: string;
  /** The unique ID that the server gives the conversation. */
  id?: string;
  /** A custom ID that your app sets for this conversation. */
  customConversationId?: string;
  /** The first question or message of the conversation. */
  question?: string;
  /** The unique ID of the operator who is attending the conversation. */
  attenderId?: string;
  /** The display name of the operator who is attending the conversation. */
  attenderName?: string;
  /** The email address of the operator who is attending the conversation. */
  attenderEmail?: string;
  /** The name of the department that this conversation is assigned to. */
  departmentName?: string;
  /** The feedback that the visitor gave for this conversation. */
  feedback?: string;
  /** The rating that the visitor gave for this conversation. */
  rating?: string;
  /** The current position of the visitor in the queue for an operator. It is `-1` if the visitor is not in a queue. */
  queuePosition: number;
  /** The media of this conversation, which is a voice call, if there is one. */
  media?: SalesIQMedia;

  constructor(data: any = {}) {
    this.type = data.type;
    this.id = data.id;
    this.customConversationId = data.customConversationId;
    this.question = data.question;
    this.attenderId = data.attenderId;
    this.attenderName = data.attenderName;
    this.attenderEmail = data.attenderEmail;
    this.departmentName = data.departmentName;
    this.feedback = data.feedback;
    this.rating = data.rating;
    this.queuePosition = data.queuePosition ?? -1;
    if (data.media) this.media = new SalesIQMedia(data.media);
  }
}

/* ----------  Chat conversation  ---------- */
/**
 * Represents a text chat conversation.
 */
export class SalesIQChatConversation extends SalesIQConversation {
  /** Whether a bot is handling the conversation now. */
  isBotAttender: boolean;
  /** The current status of the chat. */
  status?: ChatStatus;
  /** The number of unread messages in this conversation. */
  unreadCount: number;
  /** The latest message in the conversation, if there is one. */
  lastSalesIQMessage?: SalesIQMessage;

  constructor(data: any = {}) {
    super(data);
    this.isBotAttender = data.isBotAttender ?? false;
    this.status = parseEnum<ChatStatus>(ChatStatus, data.status);
    this.unreadCount = data.unreadCount ?? 0;
    if (data.lastSalesIQMessage) {
      this.lastSalesIQMessage = new SalesIQMessage(data.lastSalesIQMessage);
    }
  }
}

/* ----------  Call conversation  ---------- */
/**
 * Represents a voice call conversation.
 */
export class SalesIQCallConversation extends SalesIQConversation {
  /** The current status of the call. */
  status?: CallStatus;

  constructor(data: any = {}) {
    super(data);
    this.status = parseEnum<CallStatus>(CallStatus, data.status);
  }
}

/* ----------  Factory  ---------- */
/**
 * Builds the specific {@link SalesIQConversation} subtype from raw data, based on its `type` field.
 * It returns a {@link SalesIQChatConversation} or a {@link SalesIQCallConversation}.
 * When the type is not known, it returns the base {@link SalesIQConversation}.
 *
 * @param data - The raw conversation data to parse.
 * @returns The parsed conversation instance.
 */
export function parseConversation(
  data: SalesIQConversation
): SalesIQConversation {
  if (!data || !data.type) return new SalesIQConversation(data);

  switch (data.type) {
    case 'chat':
      return new SalesIQChatConversation(data);
    case 'call':
      return new SalesIQCallConversation(data);
    default:
      return new SalesIQConversation(data);
  }
}

/**
 * Turns an array of raw conversation data into {@link SalesIQConversation} instances.
 *
 * @param data - The raw conversation list to parse.
 * @returns An array of conversations, or an empty array if `data` is not an array.
 */
export function parseConversationList(data: any[]): SalesIQConversation[] {
  if (!Array.isArray(data)) {
    return [];
  }

  return data.map((item) => {
    return parseConversation(item);
  });
}
