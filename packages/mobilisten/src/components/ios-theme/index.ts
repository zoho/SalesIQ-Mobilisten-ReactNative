import { SIQChatFormTheme } from './SIQChatFormTheme';
import { SIQChatWindowTheme } from './SIQChatWindowTheme';
import { SIQConversationTheme } from './SIQConversationTheme';
import { SIQEmptyViewTheme } from './SIQEmptyViewTheme';
import { SIQFAQTheme } from './SIQFAQTheme';
import { SIQFeedbackTheme } from './SIQFeedbackTheme';
import { SIQInAppNotificationTheme } from './SIQInAppNotificationTheme';
import { SIQLauncherTheme } from './SIQLauncherTheme';
import { SIQNavigationTheme } from './SIQNavigationTheme';
import { SIQNoNetworkBannerTheme } from './SIQNoNetworkBannerTheme';
import { SIQOfflineBannerTheme } from './SIQOfflineBannerTheme';
import { SIQTabBarTheme } from './SIQTabBarTheme';

/**
 * Holds all the appearance options of the SalesIQ iOS SDK. Set a global
 * {@link ZSIQTheme.themeColor themeColor}, and adjust each screen through its own
 * sub-theme. Then apply it with the theme API of the SDK.
 */
export default class ZSIQTheme {
  /** The main brand color of the SDK screens. Many other properties use this color when you do not set them. */
  themeColor = 'null'; //No I18N
  /** The appearance options of the chat launcher, which are the floating launcher button and its unread badge. */
  Launcher = new SIQLauncherTheme();
  /** The appearance options of the tab bar, which are the background and the colors of active and inactive tabs. */
  TabBar = new SIQTabBarTheme();
  /** The appearance options of the navigation bar, which are the background, title, and tint colors. */
  Navigation = new SIQNavigationTheme();
  /** The appearance options of the empty state view, which are the background, the text, and the start chat button. */
  EmptyView = new SIQEmptyViewTheme();
  /** The appearance options of the offline banner, which appears when the brand is offline. */
  OfflineBanner = new SIQOfflineBannerTheme();
  /** The appearance options of the banner that appears when there is no network, or while the SDK waits for the network. */
  NetworkWaitingBanner = new SIQNoNetworkBannerTheme();
  /** The appearance options of the conversation list, which are the background and the list items. */
  Conversation = new SIQConversationTheme();
  /** The appearance options of the FAQ and article screens, which are the header, the list items, and the article view. */
  FAQ = new SIQFAQTheme();
  /** The appearance options of the chat window, such as messages, banners, the input, and attachments. */
  Chat = new SIQChatWindowTheme();
  /** The appearance options of the pre-chat form and the offline form, which are the fields, buttons, and checkboxes. */
  Form = new SIQChatFormTheme();
  /** The appearance options of the feedback screen, which are the text, the skip and submit buttons, and the input field. */
  Feedback = new SIQFeedbackTheme();
  /** The appearance options of the in-app notification banner, which are the title, subtitle, background, and corners. */
  InAppNotification = new SIQInAppNotificationTheme();
}
