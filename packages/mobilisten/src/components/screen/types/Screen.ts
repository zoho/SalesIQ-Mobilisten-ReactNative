// ─── Enums ───────────────────────────────────────────────────────────────────

/** The session type of a conversation, which is a chat or a call. */
export enum SIQSessionType {
  /** A chat session. */
  CHAT = 'chat',
  /** A voice call session. */
  CALL = 'call',
}

/** The type of conversations that the conversation list shows. */
export enum SIQConversationType {
  /** Shows only chat conversations. */
  CHAT = 'chat',
  /** Shows only call conversations. */
  CALL = 'call',
  /** Shows both chat and call conversations. */
  ALL = 'all',
  /** Shows no existing conversations. */
  NONE = 'none',
}

/** The filter of the conversation list. */
export enum SIQConversationFilter {
  /** Shows only ongoing conversations, which are open. */
  ONGOING = 'ongoing',
  /** Shows only ended conversations, which are closed. */
  ENDED = 'ended',
  /** Shows all conversations, whatever their status. */
  ALL = 'all',
}

/** The behavior of the SDK when a new session starts. */
export enum SIQSessionBehaviorType {
  /** Does not start a new session automatically. */
  NONE = 'none',
  /** Always starts a new session. */
  ALWAYS_NEW = 'alwaysNew',
  /** Continues an existing session if there is one. Otherwise, it starts a new one. */
  CONTINUE_OR_NEW = 'continueOrNew',
}

// ─── Data Shapes (serializable plain objects) ─────────────────────────────────

/**
 * A serializable configuration of the conversation list. Build it with the {@link SIQConversationList}
 * factory. Like the native Android `ConversationList` sealed class, the chat, call, and all lists have
 * a status filter, and the none list has no filter.
 */
export type SIQConversationListData =
  | {
      /** The type of conversations that the list shows: chats, calls, or both. */
      type:
        | SIQConversationType.CHAT
        | SIQConversationType.CALL
        | SIQConversationType.ALL;
      /** The status filter of the list. */
      filter: SIQConversationFilter;
    }
  | {
      /** A list that shows no existing conversations. */
      type: SIQConversationType.NONE;
    };

/**
 * A serializable configuration of the session behavior. Build it with the {@link SIQSessionBehavior}
 * factory. Like the native Android `SessionBehavior` sealed class, only the always-new and
 * continue-or-new behaviors have a session type.
 */
export type SIQSessionBehaviorData =
  | {
      /** Does not start a new session. */
      type: SIQSessionBehaviorType.NONE;
    }
  | {
      /** Always starts a new session, or continues an existing one if there is one. */
      type:
        | SIQSessionBehaviorType.ALWAYS_NEW
        | SIQSessionBehaviorType.CONTINUE_OR_NEW;
      /** The session type that the behavior applies to. */
      sessionType: SIQSessionType;
    };

// ─── SIQConversationList factory ─────────────────────────────────────────────

/**
 * Builds the configuration of a conversation list. It works like
 * `ZSIQConversationList` on iOS.
 *
 * @example
 * ```ts
 * SIQConversationList.all()
 * SIQConversationList.chat(SIQConversationFilter.ONGOING)
 * ```
 */
export const SIQConversationList = {
  /**
   * Builds a conversation list that has only chats.
   * @param filter - The status of the conversations to include. The default is {@link SIQConversationFilter.ONGOING}, as on Android.
   */
  chat: (
    filter: SIQConversationFilter = SIQConversationFilter.ONGOING
  ): SIQConversationListData => ({
    type: SIQConversationType.CHAT,
    filter,
  }),
  /**
   * Builds a conversation list that has only calls.
   * @param filter - The status of the conversations to include. The default is {@link SIQConversationFilter.ONGOING}, as on Android.
   */
  call: (
    filter: SIQConversationFilter = SIQConversationFilter.ONGOING
  ): SIQConversationListData => ({
    type: SIQConversationType.CALL,
    filter,
  }),
  /**
   * Builds a conversation list that has both chats and calls.
   * @param filter - The status of the conversations to include. The default is {@link SIQConversationFilter.ALL}.
   */
  all: (
    filter: SIQConversationFilter = SIQConversationFilter.ALL
  ): SIQConversationListData => ({
    type: SIQConversationType.ALL,
    filter,
  }),
  /**
   * Builds a conversation list that shows no existing conversations. It has no status filter.
   */
  none: (): SIQConversationListData => ({
    type: SIQConversationType.NONE,
  }),
};

// ─── SIQSessionBehavior factory ──────────────────────────────────────────────

/**
 * Builds the configuration of a session behavior. It works like
 * `ZSIQSessionBehavior` on iOS.
 *
 * @example
 * ```ts
 * SIQSessionBehavior.none
 * SIQSessionBehavior.alwaysNew(SIQSessionType.CHAT)
 * SIQSessionBehavior.continueOrNew(SIQSessionType.CALL)
 * ```
 */
export const SIQSessionBehavior = {
  /** Does not start a new session. */
  none: {
    type: SIQSessionBehaviorType.NONE,
  } as SIQSessionBehaviorData,
  /**
   * Always starts a new session of the given type.
   * @param sessionType - The session type to start, which is `chat` or `call`.
   */
  alwaysNew: (sessionType: SIQSessionType): SIQSessionBehaviorData => ({
    type: SIQSessionBehaviorType.ALWAYS_NEW,
    sessionType,
  }),
  /**
   * Continues an existing session of the given type if there is one. Otherwise, it starts a new one.
   * @param sessionType - The session type to continue or start, which is `chat` or `call`.
   */
  continueOrNew: (sessionType: SIQSessionType): SIQSessionBehaviorData => ({
    type: SIQSessionBehaviorType.CONTINUE_OR_NEW,
    sessionType,
  }),
};

// ─── Screen data shapes ───────────────────────────────────────────────────────

/** A serializable configuration of a conversation screen. Build it with the {@link SIQConversationScreen} factory. */
export type SIQConversationScreenData = {
  /** The value that marks this as a conversation screen. */
  screenType: 'conversation';
  /** The ID of an existing conversation to open. It is set only when you open a conversation by its ID. */
  id?: string;
  /** The configuration of the conversation list on the screen. */
  list: SIQConversationListData;
  /** The session type of the screen. It is not set for a list with the none session behavior, as on Android. */
  sessionType?: SIQSessionType;
  /** The session behavior that the SDK uses when it opens the screen. */
  sessionBehavior: SIQSessionBehaviorData;
};

/** A serializable configuration of a Knowledge Base screen. Build it with the {@link SIQKnowledgeBaseScreen} factory. */
export type SIQKnowledgeBaseScreenData = {
  /** The value that marks this as a Knowledge Base screen. */
  screenType: 'knowledgeBase';
  /** The Knowledge Base resource type that the screen shows. `both` works only on Android for now. */
  resourceType: 'articles' | 'faqs' | 'both';
  /** The ID of a resource to open directly. It is set only when you open a specific resource. */
  id?: string;
};

/** A screen configuration that you pass to {@link ZSIQPresentSDKTypes.presentSDK ZohoSalesIQ.presentSDK()}. It is a conversation screen or a Knowledge Base screen. */
export type SIQScreen = SIQConversationScreenData | SIQKnowledgeBaseScreenData;

// ─── SIQConversationScreen factory ────────────────────────────────────────────

/**
 * Builds a `ZSIQConversation` screen. It works like the
 * two designated initializers of `ZSIQConversation` on iOS.
 *
 * @example
 * ```ts
 * // Open an existing conversation by ID
 * SIQConversationScreen.withId('chatId', SIQSessionType.CHAT)
 *
 * // Start or resume a conversation
 * SIQConversationScreen.withList(
 *   SIQConversationList.all(),
 *   SIQSessionBehavior.alwaysNew(SIQSessionType.CHAT)
 * )
 * ```
 */
export const SIQConversationScreen = {
  /**
   * Opens an existing conversation by its ID.
   *
   * @param id - The reference ID of the conversation or chat.
   * @param sessionType - The session type, which is `chat` or `call`.
   * @param list - The conversations to show in the list. The default is no list, as on Android.
   */
  withId: (
    id: string,
    sessionType: SIQSessionType,
    list: SIQConversationListData = SIQConversationList.none()
  ): SIQConversationScreenData => ({
    screenType: 'conversation',
    id,
    list,
    sessionType,
    sessionBehavior: SIQSessionBehavior.none,
  }),

  /**
   * Starts or resumes a conversation.
   *
   * @param list - The conversations to show in the list.
   * @param sessionBehavior - The behavior of the SDK when a new session starts. The default is none.
   */
  withList: (
    list: SIQConversationListData,
    sessionBehavior: SIQSessionBehaviorData = SIQSessionBehavior.none
  ): SIQConversationScreenData => ({
    screenType: 'conversation',
    list,
    // Like Android, the screen takes its session type from the behavior, and has none for the none behavior.
    ...('sessionType' in sessionBehavior
      ? { sessionType: sessionBehavior.sessionType }
      : {}),
    sessionBehavior,
  }),
};

// ─── SIQKnowledgeBaseScreen factory ───────────────────────────────────────────

/**
 * Builds a `ZSIQKnowledgeBase` screen. It works like
 * `ZSIQKnowledgeBase` on iOS.
 *
 * @example
 * ```ts
 * SIQKnowledgeBaseScreen.articles()
 * SIQKnowledgeBaseScreen.articles('articleId')
 * SIQKnowledgeBaseScreen.faqs('faqId')
 * ```
 */
export const SIQKnowledgeBaseScreen = {
  /**
   * Opens the Articles screen of the Knowledge Base.
   *
   * @param id - The ID of an article to open directly. This is optional.
   */
  articles: (id?: string): SIQKnowledgeBaseScreenData => ({
    screenType: 'knowledgeBase',
    resourceType: 'articles',
    id,
  }),

  /**
   * Opens the FAQs screen of the Knowledge Base.
   *
   * @param id - The ID of an FAQ to open directly. This is optional.
   */
  faqs: (id?: string): SIQKnowledgeBaseScreenData => ({
    screenType: 'knowledgeBase',
    resourceType: 'faqs',
    id,
  }),

  /**
   * Opens the combined Articles and FAQs screen of the Knowledge Base. This works only on Android for
   * now. On iOS, `presentSDK` rejects it with `-1006`, because the iOS SDK opens one resource type at a
   * time. The iOS SDK team is adding the combined screen.
   *
   * @param id - The ID of a resource to open directly. This is optional.
   */
  both: (id?: string): SIQKnowledgeBaseScreenData => ({
    screenType: 'knowledgeBase',
    resourceType: 'both',
    id,
  }),
};

// ─── ZSIQPresentSDKTypes interface ────────────────────────────────────────────

export interface ZSIQPresentSDKTypes {
  /**
   * Opens a SalesIQ screen from a screen configuration.
   *
   * It works like `ZohoSalesIQ.present(_ screen: ZSIQScreen?, showHomepage: Bool, completion:)`
   * on iOS.
   *
   * @param screen - The screen to open. Build it with the {@link SIQConversationScreen}
   *   or {@link SIQKnowledgeBaseScreen} factory methods. Without a screen, the SDK opens the way it
   *   does when the visitor taps the launcher, and `showHomepage` has no effect.
   * @param showHomepage - Whether to show the SalesIQ homepage behind the screen.
   * @returns A Promise that resolves to `true` when the screen opens.
   *
   * @example
   * ```ts
   * // Start a new chat and show the homepage
   * ZohoSalesIQ.presentSDK(
   *   SIQConversationScreen.withList(
   *     SIQConversationList.all(),
   *     SIQSessionBehavior.alwaysNew(SIQSessionType.CHAT)
   *   ),
   *   true
   * );
   *
   * // Open the Knowledge Base articles without the homepage
   * ZohoSalesIQ.presentSDK(SIQKnowledgeBaseScreen.articles(), false);
   *
   * // Open an existing conversation by ID
   * ZohoSalesIQ.presentSDK(
   *   SIQConversationScreen.withId('chatRefId', SIQSessionType.CHAT),
   *   false,
   * ).then(success => { console.log(success); });
   * ```
   */
  presentSDK: (screen: SIQScreen, showHomepage?: boolean) => Promise<boolean>;
}
