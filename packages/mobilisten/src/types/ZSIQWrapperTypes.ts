import type { SalesIQTimeoutType } from './SalesIQTimeoutType';
import type { ZSIQLauncherTypes } from './../components/launcher/types/Launcher';
import type { ZSIQKnowledgeBaseTypes } from './../components/knowledgebase/types/KnowledgeBase';
import type { SIQScreen } from '../components/screen/types/Screen';
import type { ChatTypes } from './../components/chat/types/Chat';
import type { SalesIQChat } from '../components/chat/types/SalesIQChat';
import type { ListenerEvent, Listeners, LauncherProps } from './Listener';
import ZSIQTheme from '../components/ios-theme';
import {
  CommunicationMode,
  SalesIQConfiguration,
  SalesIQDepartment,
} from '@react-native-zohosalesiq/mobilisten-core';
import { EmitterSubscription } from 'react-native';

/**
 * The language codes that {@link ZSIQWrapperTypes.setLanguage ZohoSalesIQ.setLanguage()} accepts.
 * Use one to change the language of the SalesIQ chat UI, for example `fr`, `de`, `ja`, or `zh_TW`.
 */
export type SalesIQLanguageCodes =
  | 'fr'
  | 'de'
  | 'es'
  | 'nl'
  | 'nb'
  | 'tr'
  | 'ru'
  | 'pt'
  | 'it'
  | 'ko'
  | 'ja'
  | 'da'
  | 'pl'
  | 'ar'
  | 'hu'
  | 'zh'
  | 'he'
  | 'ga'
  | 'ro'
  | 'th'
  | 'sv'
  | 'el'
  | 'cs'
  | 'sk'
  | 'sl'
  | 'hr'
  | 'bg'
  | 'vi'
  | 'fil'
  | 'fi'
  | 'in'
  | 'zh_TW'
  | 'ka'
  | 'hy'
  | 'fa'
  | 'ta'
  | 'kn'
  | 'bn'
  | 'hi'
  | 'gu'
  | 'mr'
  | 'te'
  | 'pa'
  | 'or'
  | 'ml'
  | 'en'
  | 'ca';

/** An error that the SDK passes to callbacks. It can include an error code and a message. */
export type CallbackError = {
  /** The error code, when the SDK provides one. */
  code?: string | number;
  /** A description of the error that a person can read. */
  message?: string;
};

/** The two kinds of conversation provider data, which are secret fields and display fields. */
export type SalesIQDataType = 'secretFields' | 'displayFields';

/** The base type of the conversation provider data that you pass to {@link ZSIQWrapperTypes.refreshData ZohoSalesIQ.refreshData()}. */
export type SalesIQBaseData = {};

/** The data that refreshes the secret fields of a conversation through {@link ZSIQWrapperTypes.refreshData ZohoSalesIQ.refreshData()}. */
export type SecretFieldsSalesIQData = SalesIQBaseData & {
  /** Marks this data as the secret fields type. */
  type: 'secretFields';
  /** The ID of the conversation. */
  conversationId: string;
};

/** The data that refreshes the display fields of a conversation through {@link ZSIQWrapperTypes.refreshData ZohoSalesIQ.refreshData()}. */
export type DisplayFieldsSalesIQData = SalesIQBaseData & {
  /** Marks this data as the display fields type. */
  type: 'displayFields';
  /** The ID of the conversation. */
  conversationId: string;
};

/**
 * Identifies the conversation data to refresh through {@link ZSIQWrapperTypes.refreshData ZohoSalesIQ.refreshData()}.
 * It names the type, `'displayFields'` or `'secretFields'`, and the conversation that it applies to.
 */
export type SalesIQData = SecretFieldsSalesIQData | DisplayFieldsSalesIQData;

/** The basic information of a visitor, which includes the name, email address, phone number, and custom key-value fields. */
export type ZSIQVisitorInfo = {
  /** The visitor's name. */
  name?: string;
  /** The visitor's email address. */
  email?: string;
  /** The phone number of the visitor. */
  phone?: string;
  /** More information about the visitor, as custom key-value pairs. */
  customInfo?: Record<string, string>;
};

/**
 * A rule that matches the path of a URI for {@link SalesIQUriScheme}. It works like the path attributes of an Android IntentFilter.
 */
export type SalesIQUriSchemePath = {
  /** How the path is matched. It can be an exact match, a prefix, a suffix, or a pattern. */
  type: 'exact' | 'prefix' | 'suffix' | 'pattern';
  /** The path or pattern to match. The SDK reads it based on the {@link SalesIQUriSchemePath.type type}. */
  value: string;
};

/**
 * Represents the `<data>` element of an Android intent filter, which the SDK uses to match URIs.
 * It works like the native Android `SalesIQUriScheme` class.
 */
export type SalesIQUriScheme = {
  /** The URI scheme, for example "http", "https", or "myapp". This field is required. */
  scheme: string;
  /** The host names to match, for example "example.com". */
  hosts?: string[];
  /** The rules that match the path of the URI. */
  paths?: SalesIQUriSchemePath[];
};

/**
 * The configuration flags that you can change at runtime with
 * {@link ZSIQWrapperTypes.updateConfiguration ZohoSalesIQ.updateConfiguration()}. For example, you can
 * turn off the neutral chat rating, track storage usage or the app install and update times, and skip
 * the homepage when a chat starts. Some keys work on only one platform. The other platform ignores them,
 * and the bridge logs the skip.
 */
export type Configuration =
  | 'NeutralRatingDisabled'
  | 'TrackStorageSpace'
  | 'TrackAppInstalledTime'
  | 'TrackAppUpdatedTime'
  | 'ShowEndSessionInInAppNotification'
  | 'ChatBotCarousalCardPropertiesOrientation'
  | 'ChatBotCarousalCardImageVisibility'
  | 'HideCreditCardMaskingConsentAlert'
  | 'DontNeedHomePageInStartFlow'
  | 'ChatFallbackDepartmentsOnReopenIfOffline'
  | 'ConnectionUIDelayDuration'
  | 'IncludeVisitorInfoInConversationInfo'
  | 'StopAVLibraryInitialization'
  | 'FeedbackCardsDeletionExpiryDuration'
  | 'ReplyEnabled'
  | 'AllowTriggersInsideSDKChatWidget';

/** The location of a visitor that you pass to {@link ZSIQWrapperTypes.setVisitorLocation ZohoSalesIQ.setVisitorLocation()}. */
type VisitorLocationType = {
  /** The latitude of the location. */
  latitude?: number;
  /** The longitude of the location. */
  longitude?: number;
  /** The name of the country. */
  country?: string;
  /** The name of the city. */
  city?: string;
  /** The name of the state or province. */
  state?: string;
  /** The ISO country code. */
  countryCode?: string;
  /** The postal code or ZIP code. */
  zipCode?: string;
};

/** The launcher properties that you pass to {@link ZSIQWrapperTypes.setLauncherPropertiesForAndroid ZohoSalesIQ.setLauncherPropertiesForAndroid()}. This works only on Android. */
type ZSIQLauncherPropTypes = {
  /** How the launcher is placed on the screen, which is floating or static. */
  mode?: LauncherProps.MODE_FLOATING | LauncherProps.MODE_STATIC;
  /** The horizontal offset, in pixels. */
  x?: number;
  /**
   * The vertical offset, in pixels, measured from the **bottom** of the screen. This works only on Android.
   * It matches the native Android `LauncherProperties.setYFromBottom()`.
   */
  yFromBottom?: number;
  /** The horizontal edge that the launcher is attached to, which is left or right. */
  horizontalDirection?:
    | LauncherProps.HORIZONTAL_LEFT
    | LauncherProps.HORIZONTAL_RIGHT;
  /** The vertical edge that the launcher is attached to, which is top or bottom. */
  verticalDirection?:
    | LauncherProps.VERTICAL_TOP
    | LauncherProps.VERTICAL_BOTTOM;
  /** The resource name of a custom icon for the default state of the launcher. */
  icon?: string;
  /** The resource name of a custom icon for the chat state of the launcher. */
  chatIcon?: string;
  /** The resource name of a custom icon for the call state of the launcher. */
  callIcon?: string;
  /** The resource name of a custom icon for the create state of the launcher. */
  createIcon?: string;
  /** The resource name of a custom icon for the close control of the launcher. */
  closeIcon?: string;
};

/** A single font face in an {@link SIQFont}. */
type SIQFontType = {
  /** The path of the font file. */
  path?: string;
};

/** A custom font family that you pass to {@link ZSIQWrapperTypes.setCustomFont ZohoSalesIQ.setCustomFont()}. */
type SIQFont = {
  /** The font face for regular weight. */
  regular?: SIQFontType;
  /** The font face for medium weight. */
  medium?: SIQFontType;
};

/** A department in the SalesIQ brand. */
export interface Department {
  /** The unique ID of the department. */
  id?: string;
  /** The name of the department. */
  name?: string;
  /** Whether the department is available now. */
  available?: boolean;
}

/**
 * Opens the SalesIQ UI of the SDK. It can show the homepage first.
 * @param screen - The screen of the SDK to open. For the screens, see {@link SIQScreen}.
 * If you do not pass a screen, the SDK opens its default UI.
 * @param showHomepage - Whether to show the homepage before the screen that you request.
 * @returns A Promise that resolves to `true` when the UI opens.
 */
export type PresentFunction = (
  screen?: SIQScreen | null,
  showHomepage?: boolean
) => Promise<boolean>;

/**
 * Provides the main APIs of the SDK through the `ZohoSalesIQ` object. With them, you can
 * initialize the SDK, open its screens, manage visitors and chats, customize the UI, and
 * listen to SDK events.
 */
export interface ZSIQWrapperTypes {
  /**
   * Initializes the SDK with the App Key and Access Key that you generated in the SalesIQ console for your bundle ID.
   * @param configuration - The SalesIQ configuration that initializes the SDK. It holds the App Key, the Access Key, and an optional visitor authentication.
   * @returns
   */
  initialize: (configuration: SalesIQConfiguration) => Promise<void>;

  /**
   * Initializes the SDK with the App Key and Access Key that you generated in the SalesIQ console for your bundle ID.
   * @param appKey - The App Key that you generated in the SalesIQ console for the bundle ID of your app.
   * @param accessKey - The Access Key that you generated in the SalesIQ console for the bundle ID of your app.
   * @returns
   * @deprecated Use {@link initialize ZohoSalesIQ.initialize()} instead.
   */
  init: (appKey: string, accessKey: string) => void;

  /**
   * Initializes the SDK with the App Key and Access Key that you generated in the SalesIQ console for your bundle ID. The callback is called when the initialization completes.
   * @param appKey - The App Key that you generated in the SalesIQ console for the bundle ID of your app.
   * @param accessKey - The Access Key that you generated in the SalesIQ console for the bundle ID of your app.
   * @param callback - Called with `true` when the initialization succeeds, or with `false` when it fails.
   * @returns
   * @deprecated Use {@link initialize ZohoSalesIQ.initialize()} instead.
   */
  initWithCallback: (
    appKey: string,
    accessKey: string,
    callback: (success: boolean) => void
  ) => void;

  /**
   * Sets a custom font for the SalesIQ UI.
   * @param font - The custom font family to use. It gives the paths of the `regular` and `medium` font files.
   * @returns
   */
  setCustomFont: (font: SIQFont) => void;

  /**
   * Opens the SDK on a specific screen.
   * @param screen - The screen to open. For the screens, see {@link SIQScreen}.
   * @param showHomepage - Whether to show the homepage first.
   * @returns A Promise that resolves to `true` when the SDK opens.
   */
  present: PresentFunction;

  /**
   * Sets the language of the chat widget in your app.
   * @param languageCode - The language of the chat widget. For the codes, see {@link SalesIQLanguageCodes}.
   * @returns
   */
  setLanguage: (languageCode: SalesIQLanguageCodes) => void;

  /**
   * Sets the default department that all chat requests from visitors are routed to.
   * @param departmentName - The name of the department.
   * @returns
   */
  setDepartment: (departmentName: string) => void;

  /**
   * Routes all incoming chat requests to the operator with the given email address.
   * @param operatorMailID - The email address of the operator who gets the incoming chat requests.
   * @returns
   * @deprecated Use {@link ChatTypes.Chat.setOperatorEmail ZohoSalesIQ.Chat.setOperatorEmail} instead.
   */
  setOperatorEmail: (operatorMailID: string) => void;

  /**
   * Shows the profile picture of the operator that the chat is routed to on the chat widget icon.
   *
   * Note: By default, the chat widget icon does not show the pictures of operators.
   * @param visibility - `true` to show the picture of the operator on the chat widget icon, or `false` to hide it.
   * @returns
   * @deprecated Use {@link ZSIQLauncherTypes.Launcher.showOperatorImage ZohoSalesIQ.Launcher.showOperatorImage} instead.
   */
  showOperatorImageInLauncher: (visibility: boolean) => void;

  /**
   * Shows an offline banner in the chat window outside business hours and when operators are busy. The banner helps visitors leave a message when no operator is available.
   * @param visibility - `true` to show the offline message banner, or `false` to hide it.
   * @returns
   * @deprecated Use {@link ChatTypes.Chat.showOfflineMessage ZohoSalesIQ.Chat.showOfflineMessage} instead.
   */
  showOfflineMessage: (visibility: boolean) => void;

  /**
   * Ends the given chat if it is open.
   * @param chatID - The ID of the chat to end.
   * @returns
   * @deprecated Use {@link ChatTypes.Chat.end ZohoSalesIQ.Chat.end} instead.
   */
  endChat: (chatID: string) => void;

  /**
   * Returns all the chats of the visitor, with the details of each chat. It returns an array of `SalesIQChat` objects.
   * @param callback - Called with an error, if any, and the chats of the visitor.
   * @returns
   *
   * Note: To get the chats as a `Promise`, use `ZohoSalesIQ.Chat.getList`.
   */
  getChats: (
    callback: (error: CallbackError, chats: SalesIQChat[] | null) => void
  ) => void;

  /**
   * Returns the chats of the visitor that have the given status.
   * @param filter - The chat status to filter by, for example open, closed, or waiting.
   * @param callback - Called with an error, if any, and the filtered array of chats, or `null`.
   * @returns
   */
  getChatsWithFilter: (
    filter: string,
    callback: (error: CallbackError, chats: SalesIQChat[] | null) => void
  ) => void;

  /**
   * Sets the visitor's name.
   *
   * @example
   * ```ts
   * // Before
   * ZohoSalesIQ.setVisitorName('Jane Doe');
   *
   * // After
   * ZohoSalesIQ.Visitor.updateProfile({ firstName: 'Jane', lastName: 'Doe' });
   * ```
   *
   * @param name - The visitor's name.
   * @deprecated Use `ZohoSalesIQ.Visitor.updateProfile()` instead.
   */
  setVisitorName: (name: string) => void;

  /**
   * Sets the visitor's email address.
   *
   * @example
   * ```ts
   * // Before
   * ZohoSalesIQ.setVisitorEmail('jane@example.com');
   *
   * // After
   * ZohoSalesIQ.Visitor.updateProfile({ emailID: 'jane@example.com' });
   * ```
   *
   * @param email - The visitor's email address.
   * @deprecated Use `ZohoSalesIQ.Visitor.updateProfile()` instead.
   */
  setVisitorEmail: (email: string) => void;

  /**
   * Sets the visitor's contact number.
   *
   * @example
   * ```ts
   * // Before
   * ZohoSalesIQ.setVisitorContactNumber('+15550001234');
   *
   * // After
   * ZohoSalesIQ.Visitor.updateProfile({ phone: { code: '+1', number: '5550001234' } });
   * ```
   *
   * @param contactNumber - The visitor's contact number.
   * @deprecated Use `ZohoSalesIQ.Visitor.updateProfile()` instead.
   */
  setVisitorContactNumber: (contactNumber: string) => void;

  /**
   * Adds more information about the visitor. Operators see it in the pane beside the chat window while they chat with the visitor.
   * @param key - The name of the information.
   * @param value - The value of the information.
   * @returns
   * @deprecated Use `ZohoSalesIQ.Visitor.updateProfile()` instead.
   */
  setVisitorAddInfo: (key: string, value: string) => void;

  /**
   * Fills the message box with a predefined question when the visitor starts a chat with your operators.
   * @param question - The predefined question that fills the message box.
   * @returns
   * @deprecated Use {@link ChatTypes.Chat.setQuestion ZohoSalesIQ.Chat.setQuestion} instead.
   */
  setQuestion: (question: string) => void;

  /**
   * Sets the title of the conversation list screen in the SDK.
   * @param title - The title of the conversation list screen.
   * @returns
   */
  setConversationListTitle: (title: string) => void;

  /**
   * Returns the image of the operator who attended the chat.
   * @param attenderId - The ID of the operator whose image you want.
   * @param fetchDefaultImage - `true` to return the default placeholder image when the operator has no custom image.
   * @param callback - Called with an error, if any, and the image data.
   * @returns
   * @deprecated Use {@link ChatTypes.Chat.fetchAttenderImage ZohoSalesIQ.Chat.fetchAttenderImage} instead.
   */
  fetchAttenderImage: (
    attenderId: string,
    fetchDefaultImage: boolean,
    callback: (error: CallbackError, image: string) => void
  ) => void;

  /**
   * Registers a visitor with a unique ID in the SDK. If your app has sign-in and sign-out, register the visitor when they sign in. The SDK then syncs their activity across platforms.
   *
   * @param visitorId - The unique ID of the visitor to register.
   * @param callback - Called with an error, if any, and a boolean that tells whether the registration succeeded.
   * @returns
   */
  registerVisitor: {
    (
      visitorId: string,
      callback?: (error: CallbackError, result: boolean) => void
    ): void;
  };

  /**
   * Changes the theme color of the SDK on iOS. The new color applies to all screens of the SDK UI on iOS devices.
   * @param hexcode - The hex color code of the theme color on iOS, for example `"#RRGGBB"`.
   * @returns
   */
  setThemeColorforiOS: (hexcode: string) => void;

  /**
   * Turns on in-app notifications for the SDK.
   * @returns
   * @deprecated Use {@link ZSIQNotificationTypes.Notification.enableInAppNotification ZohoSalesIQ.Notification.enableInAppNotification(true)} instead.
   */
  enableInAppNotification: () => void;

  /**
   * Turns off in-app notifications for the SDK.
   * @returns
   * @deprecated Use {@link ZSIQNotificationTypes.Notification.enableInAppNotification ZohoSalesIQ.Notification.enableInAppNotification(false)} instead.
   */
  disableInAppNotification: () => void;

  /**
   * Unregisters a visitor that you registered with the {@link registerVisitor} API. If your app has sign-in and sign-out, unregister the visitor when they sign out.
   * This clears the data that the SDK holds for the visitor, such as their past conversations.
   *
   * @param callback - Called with an error, if any, when the visitor is unregistered.
   * @returns
   */
  unregisterVisitor: {
    (callback?: (error: CallbackError) => void): void;
  };

  /**
   * Sets a title for a screen in your app. With screen titles, you can follow the path that visitors take through your app.
   * @param title - The page title of the current screen, which is used to track the visitor.
   * @returns
   * @deprecated Use {@link ZSIQTrackingTypes.Tracking.setPageTitle ZohoSalesIQ.Tracking.setPageTitle} instead.
   */
  setPageTitle: (title: string) => void;

  /**
   * Registers a custom action that you created.
   *
   *
   * Note: You must register every custom action that the bot script uses. An action that is not registered cannot be used in the chat.
   * @param actionName - The name of the custom action to register.
   * @returns
   * @deprecated Use {@link ZSIQChatActionsTypes.ChatActions.register ZohoSalesIQ.ChatActions.register} instead.
   */
  registerChatAction: (actionName: string) => void;

  /**
   * Unregisters the custom action with the given name.
   *
   *
   * Note: After you unregister an action, it can no longer be used in the chat.
   * @param actionName - The name of the custom action to unregister.
   * @returns
   * @deprecated Use {@link ZSIQChatActionsTypes.ChatActions.unregister ZohoSalesIQ.ChatActions.unregister} instead.
   */
  unregisterChatAction: (actionName: string) => void;

  /**
   * Unregisters all the custom actions that you registered with the {@link registerChatAction registerChatAction} API.
   * @returns
   * @deprecated Use {@link ZSIQChatActionsTypes.ChatActions.unregisterAll ZohoSalesIQ.ChatActions.unregisterAll} instead.
   */
  unregisterAllChatActions: () => void;

  /**
   * Sets the timeout of custom actions, in seconds. An action times out when it stays in progress for longer than this period.
   *
   * Note: The default timeout period is 30 seconds.
   * @param timeoutInSec - The timeout of custom actions, in seconds.
   * @returns
   * @deprecated Use {@link ZSIQChatActionsTypes.ChatActions.setTimeout ZohoSalesIQ.ChatActions.setTimeout} instead.
   */
  setChatActionTimeout: (timeoutInSec: number) => void;

  /**
   * Sets a secondary location for the visitor. Operators see it on the visitor information page, in the **Secondary Location** section.
   * This method takes an object whose keys describe the location of the visitor.
   *
   * Note: If you set the latitude and longitude with this API, the location widget map shows them instead of the device location of the visitor.
   * This applies only when the bot script does not add a preselected location.
   * @param location - The location of the visitor, as a {@link VisitorLocationType}.
   * @returns
   */
  setVisitorLocation: (location: VisitorLocationType) => void;

  /**
   *
   * Note: This API was deprecated in version {@link https://github.com/zoho/SalesIQ-Mobilisten-ReactNative/releases/tag/v9.4.0}.
   * Use these methods instead:
   * - ZohoSalesIQ.addListener() for general events.
   * - ZohoSalesIQ.Chat.addListener() for chat events.
   * - ZohoSalesIQ.KnowledgeBase.addListener() for Knowledge Base events.
   * - ZohoSalesIQ.Notification.addListener() for notification events.
   * - ZohoSalesIQ.Launcher.addListener() for launcher events.
   *
   * Listens to the events of the SDK, so that you can run your own actions when they occur.
   * @param type - The name of the event to listen to.
   * @param listener - Called with the data of the event each time the event is triggered.
   * @returns
   * @deprecated
   */
  addEventListener: (
    type: string,
    listener: ({ ...params }?: any) => void
  ) => void;

  /**
   * Makes the SalesIQ theme mode follow the theme of the device.
   *
   * Note: This works only on Android.
   * @param sync - `true` to make the SalesIQ theme follow the light or dark theme of the device, or `false` to stop it.
   * @returns
   */
  syncThemeWithOsForAndroid: (sync: boolean) => void;

  /**
   * Returns all the departments of the brand that the SDK is configured for.
   * @param callback - Called with an error, if any, and the array of departments in the brand.
   * @returns
   *
   * @link https://www.zoho.com/salesiq/help/developer-section/react-native-sdk-get-departments.html
   * @deprecated Use {@link ZSIQConversationTypes.Conversation.getDepartments ZohoSalesIQ.Conversation.getDepartments} instead.
   */
  getDepartments: (
    callback: (error: CallbackError, departments: Department[]) => void
  ) => void;

  /**
   * Checks whether the visitor can have more than one open chat at the same time. The value comes from the **Parallel conversations** setting.
   * To find it in the SalesIQ console, open **Settings**, select **Brands**, choose your brand, go to **Flow Controls**, then **Parallel conversations**.
   *
   * Note: Call this API only after the SDK initializes. Otherwise, the value may not match your configuration.
   *
   * @param callback - Called with `true` if the visitor cannot have more than one open chat, or with `false` otherwise.
   * @returns
   */
  isMultipleOpenChatRestricted: (
    callback: (restricted: boolean) => void
  ) => void;

  /**
   * Checks whether the visitor can start a new chat. The value depends on your business hours and on the setting that hides the chat widget when you are offline.
   * The value is also `false` if an operator blocks the IP address of the visitor.
   * Use it when you build your own support UI, where the {@link ZSIQWrapperTypes.openChat() ZohoSalesIQ.openChat()} API lets the visitor start a new conversation.
   * @param callback - Called with `true` if the visitor can start a new chat, or with `false` otherwise.
   * @returns
   */
  isChatEnabled: (callback: (isEnabled: boolean) => void) => void;

  /**
   * Returns the number of unread messages.
   * @param callback - Called with the number of unread messages.
   * @returns
   */
  getChatUnreadCount: (callback: (unreadCount: number) => void) => void;

  /**
   * Customizes the position and mode of the launcher button. Choose the mode that suits your app.
   *
   *
   * @param launcherPropertiesMap - The launcher properties to use on Android, which are the mode, position, direction, and custom icons.
   * @returns
   *
   * @see {@link https://www.zoho.com/salesiq/help/developer-section/react-native-sdk-launcher-button-customization.html}
   */
  setLauncherPropertiesForAndroid: (
    launcherPropertiesMap: ZSIQLauncherPropTypes
  ) => void;

  /**
   * Applies a SalesIQ theme on Android from a style resource in your app.
   * @param value - The name of the Android style resource to use as the SalesIQ theme.
   * @returns
   */
  setThemeForAndroid: (value: string) => void;

  /**
   * Replaces the localizable strings of the SDK with your own. Pass the name of the `.xcstrings` or `.strings` file that has your localized strings.
   *
   *
   * @param fileName - The name of the `.xcstrings` or `.strings` file that has your custom localized strings.
   * @returns
   */
  registerLocalizationFileForiOS: (fileName: string) => void;

  /**
   * Registers the device for push notifications again.
   *
   * @platform iOS only. The native Android SDK has no public API that registers an issued push
   * token again, so this method has no effect on Android.
   */
  reRegisterPush: () => void;

  /**
   * Redraws the launcher button, so that it shows recent changes to its properties or state right away.
   * @returns
   */
  refreshLauncher: () => void;

  /**
   * Changes the theme of the SDK UI on iOS. The new theme applies to all screens of the SDK UI.
   *
   * @platform iOS only. Android has no matching API that sets colors at runtime. On Android, you set the theme
   * with style resources through {@link setThemeForAndroid}. On Android, this method has no effect.
   * @see {@link https://www.zoho.com/salesiq/help/developer-section/react-native-sdk-ui-theme-color.html}
   * @param value - The theme configuration for all screens of the SDK UI on iOS.
   * @returns
   */
  setThemeForiOS: (value: ZSIQTheme) => void;

  /**
   * Sends an event to the SDK in reply to some of its callbacks.
   *
   * To complete a chat action, use `COMPLETE_CHAT_ACTION`. It replaces the removed `completeChatAction` and `completeChatActionWithMessage` APIs.
   *
   * @example
   * ```ts
   * // Complete a chat action with success
   * ZohoSalesIQ.sendEvent(ZohoSalesIQ.Event.COMPLETE_CHAT_ACTION, uuid, true, 'Done!');
   *
   * // Complete a chat action with failure
   * ZohoSalesIQ.sendEvent(ZohoSalesIQ.Event.COMPLETE_CHAT_ACTION, uuid, false, 'Failed');
   * ```
   *
   * @param eventName - The event type to send.
   * @param rest - More arguments, which depend on the event type.
   */
  sendEvent: (
    eventName:
      | ListenerEvent.OPEN_URL
      | ListenerEvent.COMPLETE_CHAT_ACTION
      | ListenerEvent.VISITOR_REGISTRATION_FAILURE,
    ...rest: any[]
  ) => void;

  /**
   * Closes all the UI of the SDK, so that the visitor returns to your app right away. The launcher stays as it is.
   */
  dismissUI: () => void;

  /**
   * Sets the scheme, host, and path rules for the incoming URIs that the SDK responds to.
   * This adds support for deep links.
   *
   * Note: This works only on Android. This API has no effect on iOS.
   * @param scheme - The URI scheme configuration. For details, see {@link SalesIQUriScheme}.
   */
  setUriScheme: (scheme: SalesIQUriScheme) => void;

  // These APIs are not needed for now, will handle if it is needed in future.
  // isLiveChatAvailable: (callback: (isAvailable: boolean) => void) => void;
  // isBrandOnline: (callback: (isOnline: boolean) => void) => void;

  /**
   * Sets where the SDK takes its theme configuration from.
   * @param source - `portal` to use the configuration of the SalesIQ portal, or `sdk` to use the configuration of the SDK.
   */
  setThemeSource: (source: 'portal' | 'sdk') => void;

  /**
   * Adds a listener for the events of the SDK, so that you can follow the actions of the visitor in your app.
   * {@link addListener ZohoSalesIQ.addListener} calls the callback for each action that the visitor takes.
   * @param callback - Called with the event data each time a SalesIQ event is triggered.
   * @returns
   */
  addListener: (
    callback: (callbackData: Listeners) => void
  ) => EmitterSubscription;

  /**
   * Updates one configuration flag of the SDK at runtime.
   * @param configuration - The configuration option to update. For the options, see {@link Configuration}.
   * @param value - The value to set for the given configuration option.
   * @returns
   */
  updateConfiguration: (
    configuration: Configuration,
    value: string | number | boolean
  ) => void;

  /**
   * Sets how long the SDK waits for a data provider to answer. It works like the native Android
   * `ZohoSalesIQ.setTimeout(SalesIQTimeoutType, millis)`.
   *
   * @param type - The timeout to set: {@link SalesIQTimeoutType.SECRET_FIELDS} or {@link SalesIQTimeoutType.DISPLAY_FIELDS}.
   * @param millis - The timeout, in milliseconds.
   */
  setTimeout: (type: SalesIQTimeoutType, millis: number) => void;

  /**
   * Refreshes the provider data of a conversation, which can be its secret fields or its display fields.
   *
   * @param data - The {@link SalesIQData} that names the data type and the conversation to refresh.
   * @returns A promise that resolves when the data is refreshed. If the refresh fails, it rejects with a {@link CallbackError}.
   */
  refreshData: (data: SalesIQData) => Promise<void>;

  /**
   * Returns the communication mode that is set for the SDK.
   * @returns A promise that resolves to the current {@link CommunicationMode}, or to `null` if no mode is set.
   */
  getCommunicationMode: () => Promise<CommunicationMode | null>;

  /**
   * Sets a custom session ID for the current session of the visitor.
   * @param id - The ID of the session.
   */
  setSessionId: (id: string) => void;

  /** The {@link ListenerEvent} enum, which lists the event types for {@link sendEvent} and the event listeners of the SDK. */
  Event: typeof ListenerEvent;
}

// Sample export for using ZSIQKnowledgeBaseTypes in this file
/** An internal alias that makes {@link ZSIQKnowledgeBaseTypes} available in this module. */
export type _ZSIQKnowledgeBaseTypes = ZSIQKnowledgeBaseTypes;
/** An internal alias that makes {@link ZSIQLauncherTypes} available in this module. */
export type _ZSIQLauncherTypes = ZSIQLauncherTypes;
/** An internal alias that makes {@link ChatTypes} available in this module. */
export type _ZSIQChatTypes = ChatTypes;
