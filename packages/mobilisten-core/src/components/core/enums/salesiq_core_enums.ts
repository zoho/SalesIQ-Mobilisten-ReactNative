/**
 * The modes of communication that a brand or department supports.
 */
export enum CommunicationMode {
  /** Supports only text chat. */
  CHAT = 'CHAT',
  /** Supports only voice calls. */
  CALL = 'CALL',
  /** Supports both chat and voice calls. */
  CHAT_AND_CALL = 'CHAT_AND_CALL',
}
