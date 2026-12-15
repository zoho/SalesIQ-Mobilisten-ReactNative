import { SalesIQDepartment } from './SalesIQDepartment';

/**
 * The attributes of a conversation. Pass them to the APIs that start a chat or a call,
 * to set how the conversation looks and where it is routed.
 */
export interface SalesIQConversationAttributes {
  /**
   * The display name of the conversation. This is not the name of the visitor. Use it to
   * show the operator, the department, or any custom label for your support team.
   */
  name?: string | null;
  /** Any extra information to show for the conversation. */
  additionalInfo?: string | null;
  /** The display picture of the conversation, which is a URL, an image, or a drawable resource. */
  displayPicture?: any | null;
  /**
   * The departments that the conversation can be routed to. With the APIs that start a conversation,
   * at least one valid department is required. The SDK ignores departments that are not valid.
   */
  departments?: SalesIQDepartment[] | null;
}
