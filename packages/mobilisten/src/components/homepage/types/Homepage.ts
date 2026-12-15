/**
 * Represents the widget types on the SalesIQ homepage.
 *
 * Use them with {@link ZSIQHomepageTypes.Homepage.setVisibility} to show or hide
 * each homepage widget.
 */
export enum SIQWidget {
  /** The chat widget, which starts a new conversation. */
  CHAT = 'HOMEPAGE_WIDGET_CHAT',
  /** The call widget, which starts a voice call with support. */
  CALL = 'HOMEPAGE_WIDGET_CALL',
  /** The widget for Knowledge Base articles. */
  ARTICLES = 'HOMEPAGE_WIDGET_ARTICLES',
  /** The widget for Knowledge Base FAQs. */
  FAQS = 'HOMEPAGE_WIDGET_FAQS',
  /** The widget that shows the history of previous chats and calls. */
  PREVIOUS_CONVERSATION = 'HOMEPAGE_WIDGET_PREVIOUS_CONVERSATION',
  /** A card that shows a promotional or informational image. */
  IMAGE_CARD = 'HOMEPAGE_WIDGET_IMAGE_CARD',
  /** A card that shows a promotional or informational video. */
  VIDEO_CARD = 'HOMEPAGE_WIDGET_VIDEO_CARD',
}

export interface ZSIQHomepageTypes {
  /** Provides the APIs for the SalesIQ homepage. With them, you can turn on the homepage and show or hide each widget. */
  Homepage: {
    /**
     * Shows or hides a widget on the SalesIQ homepage.
     *
     * @param widget - The widget type to show or hide. Use a {@link SIQWidget} value.
     * @param visible - `true` to show the widget, or `false` to hide it.
     *
     * @example
     * ```ts
     * // Hide the chat widget
     * ZohoSalesIQ.Homepage.setVisibility(SIQWidget.CHAT, false);
     *
     * // Show the articles widget
     * ZohoSalesIQ.Homepage.setVisibility(SIQWidget.ARTICLES, true);
     * ```
     *
     * @see {@link SIQWidget} for all the widget types.
     */
    setVisibility: (widget: SIQWidget, visible: boolean) => void;

    /**
     * Turns the whole SalesIQ homepage on or off.
     *
     * When it is off, visitors cannot see or open the homepage.
     * This setting lasts for the current session.
     *
     * @param enabled - `true` to turn on the homepage, or `false` to turn it off.
     *
     * @example
     * ```ts
     * // Disable the homepage
     * ZohoSalesIQ.Homepage.setEnabled(false);
     *
     * // Enable the homepage
     * ZohoSalesIQ.Homepage.setEnabled(true);
     * ```
     */
    setEnabled: (enabled: boolean) => void;

    /** The widget types that you can use with {@link setVisibility}. */
    Widget: typeof SIQWidget;
  };
}
