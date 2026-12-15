/** The values of the `type` field of a {@link SalesIQTriggerSource}. */
export enum SalesIQTriggerSourceType {
  /** The visitor opened the app. */
  LANDED_ON_APP = 'LANDED_ON_APP',
  /** The visitor opened a page or screen of the app. */
  ACCESSED_PAGE = 'ACCESSED_PAGE',
  /** The visitor opened the chat, for example by tapping the chat button. */
  CLICKED_ON_CHAT_WIDGET = 'CLICKED_ON_CHAT_WIDGET',
  /** The visitor did a custom action that your app registered. */
  PERFORMED_CUSTOM_ACTION = 'PERFORMED_CUSTOM_ACTION',
}

/**
 * The visitor opened the app. There are no extra details.
 *
 * When proactive tracking is on, the SDK asks for this source each time it starts tracking the
 * visitor, including after it reconnects.
 */
export interface TriggerSourceLandedOnApp {
  /** The kind of source, which is a {@link SalesIQTriggerSourceType} value. */
  type: SalesIQTriggerSourceType.LANDED_ON_APP;
}

/** The visitor opened a particular page or screen of the app. */
export interface TriggerSourceAccessedPage {
  /** The kind of source, which is a {@link SalesIQTriggerSourceType} value. */
  type: SalesIQTriggerSourceType.ACCESSED_PAGE;
  /**
   * The title of the page that the visitor opened. It is the title that your app set with
   * `Tracking.setPageTitle`, and it can be left out.
   */
  pageTitle?: string;
}

/** The visitor opened the chat, for example by tapping the chat button. There are no extra details. */
export interface TriggerSourceClickedOnChatWidget {
  /** The kind of source, which is a {@link SalesIQTriggerSourceType} value. */
  type: SalesIQTriggerSourceType.CLICKED_ON_CHAT_WIDGET;
}

/**
 * The visitor did a custom action that your app registered, through `Visitor.performCustomAction`,
 * or your app started a chat with a custom action name through `Chat.startWithTrigger`.
 */
export interface TriggerSourcePerformedCustomAction {
  /** The kind of source, which is a {@link SalesIQTriggerSourceType} value. */
  type: SalesIQTriggerSourceType.PERFORMED_CUSTOM_ACTION;
  /** The name of the custom action. A custom action trigger always has a name. */
  actionName: string;
}

/**
 * What the visitor did that made the SDK start a trigger. Check its `type` to learn which source it
 * is. Only the source that has details carries them: `pageTitle` for an accessed page, and
 * `actionName` for a custom action. It matches the native `SalesIQTriggerSource` on Android and iOS.
 */
export type SalesIQTriggerSource =
  | TriggerSourceLandedOnApp
  | TriggerSourceAccessedPage
  | TriggerSourceClickedOnChatWidget
  | TriggerSourcePerformedCustomAction;

/**
 * The details of a trigger that the SDK passes to {@link SalesIQTriggerDataProvider.getDisplayFields}.
 * The SDK usually starts a trigger before any conversation exists. It matches the native
 * `SalesIQTrigger` on Android and iOS.
 */
export interface SalesIQTrigger {
  /** What the visitor did that made the SDK start this trigger. */
  source: SalesIQTriggerSource;
  /** The custom chat ID that your app passed to `Chat.startWithTrigger`, if any. */
  customChatId?: string;
}

/** An object of display field names and their values. The display fields callback of the trigger data provider returns it. */
export interface TriggerDisplayFields {
  [key: string]: any;
}

/**
 * Provides the visitor display fields of a trigger. The SDK merges the fields into the visitor
 * information that the trigger's conditions check, and never stores them. It matches the native
 * `SalesIQTriggerDataProvider` on Android and `ZohoSalesIQTriggerDelegate` on iOS.
 */
export interface SalesIQTriggerDataProvider {
  /**
   * An optional async callback that returns the display fields of a trigger. Android receives every
   * value as a string.
   * @param trigger - The trigger that the SDK needs the fields for.
   * @returns A Promise that resolves to the display fields object.
   */
  getDisplayFields?: (trigger: SalesIQTrigger) => Promise<TriggerDisplayFields>;
}

export interface ZSIQTriggerTypes {
  /** Provides the APIs for triggers. With them, you can register the data provider that supplies visitor display fields when the SDK starts a trigger. */
  Trigger: {
    /**
     * Sets the trigger data provider, which provides the visitor display fields of a trigger.
     * The SDK asks for the fields each time it starts a trigger: when the visitor opens the app,
     * opens a page, opens the chat, or does a custom action. If the provider does not answer in time,
     * the SDK sends the trigger without the fields. The display fields timeout of the conversation
     * data provider also applies here. Set the provider before you call `initialize`, so that it also
     * covers the trigger that runs when the app starts.
     *
     * @param dataProvider - The data provider, with the optional getDisplayFields callback. Pass
     *   `null`, or a provider without getDisplayFields, to remove the current provider.
     *
     * @example
     * ```typescript
     * ZohoSalesIQ.Trigger.setDataProvider({
     *   getDisplayFields: async (trigger) => ({
     *     "plan": "premium",
     *     "screen": trigger.source.type === SalesIQTriggerSourceType.ACCESSED_PAGE
     *       ? trigger.source.pageTitle ?? ""
     *       : ""
     *   })
     * });
     *
     * // Remove the provider
     * ZohoSalesIQ.Trigger.setDataProvider(null);
     * ```
     */
    setDataProvider: (dataProvider: SalesIQTriggerDataProvider | null) => void;
  };
}
