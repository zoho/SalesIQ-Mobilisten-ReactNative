/**
 * Provides the APIs for custom chat actions. The `ChatActions` APIs work like the native `ZohoSalesIQ.ChatActions` API.
 * A custom action is a button that your app handles. The visitor triggers it by tapping an action on an operator or bot card.
 *
 * Register an action, then respond to it in the
 * {@link ZSIQListenerEventsType.EVENT_PERFORM_CHATACTION chat action event listener}.
 *
 * > Note: The native SDKs register an action object, which has a display label and a type. In React Native,
 * > you register an action by its name only.
 */
export interface ZSIQChatActionsTypes {
  /** The custom chat action methods under `ZohoSalesIQ.ChatActions`. */
  ChatActions: {
    /**
     * Registers a custom chat action by its name, so that the visitor can use it in the chat.
     *
     * @param actionName - The unique name of the custom action. It must match the action that you set up in the SalesIQ portal.
     *
     * @example
     * ```ts
     * ZohoSalesIQ.ChatActions.register('escalate_to_human');
     * ```
     */
    register: (actionName: string) => void;

    /**
     * Unregisters a custom chat action that you registered earlier.
     *
     * @param actionName - The name of the action to unregister.
     */
    unregister: (actionName: string) => void;

    /**
     * Unregisters every custom chat action that you registered with {@link register}.
     */
    unregisterAll: () => void;

    /**
     * Sets how long the SDK waits for your app to handle a custom action before the action times out.
     *
     * @param timeoutInSec - The timeout, in seconds.
     */
    setTimeout: (timeoutInSec: number) => void;
  };
}
