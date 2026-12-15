import {
  SalesIQConversationAttributes,
  SalesIQDepartment,
} from '@react-native-zohosalesiq/mobilisten-core';
import type { SalesIQChat } from '../../chat/types/SalesIQChat';

/** An object of conversation field names and their values. The secret fields and display fields callbacks of the data provider return it. */
export interface ConversationDelegateFields {
  [key: string]: any;
}

/**
 * Provides the secret fields and display fields of a conversation.
 * Both methods are optional. If you do not provide one, the SDK returns an empty object for it.
 */
export interface SalesIQConversationDataProvider {
  /**
   * An optional async callback that returns the secret fields of a conversation.
   * @param chat - The chat or conversation object.
   * @returns A Promise that resolves to the secret fields object.
   */
  getSecretFields?: (chat: SalesIQChat) => Promise<ConversationDelegateFields>;

  /**
   * An optional async callback that returns the display fields of a conversation.
   * @param chat - The chat or conversation object.
   * @returns A Promise that resolves to the display fields object.
   */
  getDisplayFields?: (chat: SalesIQChat) => Promise<ConversationDelegateFields>;
}

export interface ZSIQConversationTypes {
  /** Provides the APIs for conversations. With them, you can get departments, set conversation attributes, and register a data provider. */
  Conversation: {
    /**
     * Returns all the departments of the brand that the SDK is configured for.
     * @param callback
     * @returns
     * A promise that resolves to an array of SalesIQDepartment objects.
     */
    getDepartments: () => Promise<SalesIQDepartment[]>;

    /**
     * Sets custom attributes, which are the name, more information, display picture, and departments, on the conversations that the visitor starts afterward.
     * It matches the native `Conversation.setAttributes`.
     *
     * @param attributes - The conversation attributes to set.
     * @returns A promise that resolves when the attributes are set.
     */
    setAttributes: (attributes: SalesIQConversationAttributes) => Promise<void>;

    /**
     * Sets the conversation data provider, which provides the secret fields and display fields.
     * Both methods are optional. If you do not provide one, the SDK returns an empty object for it by default.
     * @param dataProvider - The data provider, with the optional getSecretFields and getDisplayFields callbacks.
     *
     * @example
     * ```typescript
     * // A full implementation with both methods
     * ZohoSalesIQ.Conversation.setDataProvider({
     *   getSecretFields: async (chat) => ({
     *     "token": "secret_token_123",
     *     "sessionId": chat.id
     *   }),
     *   getDisplayFields: async (chat) => ({
     *     "topic": "Support Request",
     *     "department": chat.departmentName ?? "general"
     *   })
     * });
     *
     * // A minimal provider. The empty object returns empty fields.
     * ZohoSalesIQ.Conversation.setDataProvider({});
     *
     * // A partial provider with only secret fields
     * ZohoSalesIQ.Conversation.setDataProvider({
     *   getSecretFields: async (chat) => ({
     *     "apiKey": "secret_key_123",
     *     "chatId": chat.id
     *   })
     * });
     * ```
     */
    setDataProvider: (dataProvider: SalesIQConversationDataProvider) => void;
  };
}
