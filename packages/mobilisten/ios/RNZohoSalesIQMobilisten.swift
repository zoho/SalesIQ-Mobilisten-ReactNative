//
//  RNZohoSalesIQMobilistenTest.swift
//  RNZohoSalesIQ
//
//  Created by Kishore Kumar A on 28/02/25.
//

import Foundation
import React
@preconcurrency import Mobilisten
import MobilistenCore

@objc(RNZohoSalesIQMobilisten)
class RNZohoSalesIQMobilisten: RCTEventEmitter, ZohoSalesIQDelegate, ZohoSalesIQChatDelegate, ZohoSalesIQKnowledgeBaseDelegate, ZohoSalesIQConversationDelegate, ZohoSalesIQTriggerDelegate {
    
    
    override class func requiresMainQueueSetup() -> Bool {
        return true
    }
    
    nonisolated(unsafe) public static let sharedInstance = RNZohoSalesIQMobilisten()
    private var hasSIQEventListener = false
    private var handleURI = true
    private var actionDictionary: [String: SIQActionHandler] = [:]

    // Store pending completion handlers for conversation delegate callbacks
    private var pendingSecretFieldsCompletions: [String: ([String: Any]) -> Void] = [:]
    private var pendingDisplayFieldsCompletions: [String: ([String: Any]) -> Void] = [:]
    private var isSecretFieldsEnabled = false
    private var isDisplayFieldsEnabled = false

    // Store pending completion handlers for trigger delegate callbacks
    private var pendingTriggerDisplayFieldsCompletions: [String: ([String: Any]) -> Void] = [:]
    private var isTriggerDisplayFieldsEnabled = false
    // How long an unanswered trigger fields request stays in the pending map, in seconds.
    private static let pendingFieldsRequestLifetime: TimeInterval = 120
    private func performAdditionalSetup() {
        // Perform additional setup here
    }
    let OPERATORS_OFFLINE = "EVENT_OPERATORS_OFFLINE"
    let OPERATORS_ONLINE = "EVENT_OPERATORS_ONLINE"
    let CHATVIEW_CLOSED = "EVENT_CHATVIEW_CLOSED"
    let CHATVIEW_OPENED = "EVENT_CHATVIEW_OPENED"
    let HOMEVIEW_CLOSED = "HOMEVIEW_CLOSED"
    let HOMEVIEW_OPENED = "HOMEVIEW_OPENED"
    let SUPPORT_OPENED = "EVENT_SUPPORT_OPENED"
    let SUPPORT_CLOSED = "EVENT_SUPPORT_CLOSED"
    let CHAT_ATTENDED = "EVENT_CHAT_ATTENDED"
    let CHAT_CLOSED = "EVENT_CHAT_CLOSED"
    let CHAT_EXPIRED = "EVENT_CHAT_EXPIRED"
    let FEEDBACK_RECEIVED = "EVENT_FEEDBACK_RECEIVED"
    let CHAT_MISSED = "EVENT_CHAT_MISSED"
    let CHAT_OPENED = "EVENT_CHAT_OPENED"
    let RATING_RECEIVED = "EVENT_RATING_RECEIVED"
    let CHAT_REOPENED = "EVENT_CHAT_REOPENED"
    let CHAT_QUEUE_POSITION_CHANGED = "EVENT_CHAT_QUEUE_POSITION_CHANGED"
    let CHAT_UNREAD_COUNT_CHANGED = "EVENT_CHAT_UNREAD_COUNT_CHANGED"
    let PERFORM_CHATACTION = "EVENT_PERFORM_CHATACTION"
    let VISITOR_IPBLOCKED = "EVENT_VISITOR_IPBLOCKED"
    let CUSTOMTRIGGER = "EVENT_CUSTOMTRIGGER"
    let BOT_TRIGGER = "EVENT_BOT_TRIGGER"
    let RE_REGISTER_PUSH = "RE_REGISTER_PUSH"
    let TYPE_OPEN = "OPEN"
    let TYPE_TRIGGERED = "TRIGGERED"
    let TYPE_PROACTIVE = "PROACTIVE"
    let TYPE_WAITING = "WAITING"
    let TYPE_CONNECTED = "CONNECTED"
    let TYPE_MISSED = "MISSED"
    let TYPE_CLOSED = "CLOSED"
    let TYPE_ENDED = "ENDED"
    let INFO_LOG = "INFO_LOG"
    let WARNING_LOG = "WARNING_LOG"
    let ERROR_LOG = "ERROR_LOG"
    let EVENT_HANDLE_URL = "EVENT_HANDLE_URL"
    let EVENT_OPEN_URL = "EVENT_OPEN_URL"
    let EVENT_COMPLETE_CHAT_ACTION = "EVENT_COMPLETE_CHAT_ACTION"
    let RESOURCE_ARTICLES = "RESOURCE_ARTICLES"
    let RESOURCE_FAQS = "RESOURCE_FAQS"
    let EVENT_RESOURCE_OPENED = "EVENT_RESOURCE_OPENED"
    let EVENT_RESOURCE_CLOSED = "EVENT_RESOURCE_CLOSED"
    let EVENT_RESOURCE_LIKED = "EVENT_RESOURCE_LIKED"
    let EVENT_RESOURCE_DISLIKED = "EVENT_RESOURCE_DISLIKED"
    let LAUNCHER_VISIBILITY_MODE_ALWAYS = "LAUNCHER_VISIBILITY_MODE_ALWAYS"
    let LAUNCHER_VISIBILITY_MODE_NEVER = "LAUNCHER_VISIBILITY_MODE_NEVER"
    let LAUNCHER_VISIBILITY_MODE_WHEN_ACTIVE_CHAT = "LAUNCHER_VISIBILITY_MODE_WHEN_ACTIVE_CHAT"
    let EVENT_HANDLE_CUSTOM_LAUNCHER_VISIBILITY = "EVENT_HANDLE_CUSTOM_LAUNCHER_VISIBILITY"
    let ACTION_SOURCE_APP = "ACTION_SOURCE_APP"
    let ACTION_SOURCE_SDK = "ACTION_SOURCE_SDK"
    let EVENT_NOTIFICATION_CLICKED = "EVENT_NOTIFICATION_CLICKED"
    let ZSIQ_EVENT_LISTENER = "ZSIQ_EVENT_LISTENER"
    let CHAT_EVENT_LISTENER = "CHAT_EVENT_LISTENER"
    let KNOWLEDGEBASE_EVENT_LISTENER = "KNOWLEDGEBASE_EVENT_LISTENER"
    let NOTIFICATION_EVENT_LISTENER = "NOTIFICATION_EVENT_LISTENER"
    let LAUNCHER_EVENT_LISTENER = "LAUNCHER_EVENT_LISTENER"
    let CONVERSATION_SECRET_FIELDS_REQUEST = "conversationSecretFieldsRequest"
    let CONVERSATION_DISPLAY_FIELDS_REQUEST = "conversationDisplayFieldsRequest"
    let TRIGGER_DISPLAY_FIELDS_REQUEST = "triggerDisplayFieldsRequest"
    let OPERATOR_IMAGE = "OPERATOR_IMAGE"
    let RATING = "RATING"
    let FEEDBACK = "FEEDBACK"
    let SCREENSHOT = "SCREENSHOT"
    let PRE_CHAT_FORM = "PRE_CHAT_FORM"
    let VISITOR_NAME = "VISITOR_NAME"
    let EMAIL_TRANSCRIPT = "EMAIL_TRANSCRIPT"
    let FILE_SHARE = "FILE_SHARE"
    let MEDIA_CAPTURE = "MEDIA_CAPTURE"
    let TAKE_PHOTO = "TAKE_PHOTO"
    let RECORD_VIDEO = "RECORD_VIDEO"
    let MEDIA_LIBRARY = "MEDIA_LIBRARY"
    let END = "END"
    let END_WHEN_IN_QUEUE = "END_WHEN_IN_QUEUE"
    let END_WHEN_BOT_CONNECTED = "END_WHEN_BOT_CONNECTED"
    let END_WHEN_OPERATOR_CONNECTED = "END_WHEN_OPERATOR_CONNECTED"
    let REOPEN = "REOPEN"
    let CALL = "CALL"
    let FILE_SHARING_WHEN_BOT_CONNECTED = "FILE_SHARING_WHEN_BOT_CONNECTED"
    let VOICE_NOTE_WHEN_BOT_CONNECTED = "VOICE_NOTE_WHEN_BOT_CONNECTED"
    
    // MobilistenFlag
    let NEUTRAL_RATING_DISABLED = "NeutralRatingDisabled"
    let TRACK_STORAGE_SPACE = "TrackStorageSpace"
    let TRACK_APP_INSTALLED_TIME = "TrackAppInstalledTime"
    let TRACK_APP_UPDATED_TIME = "TrackAppUpdatedTime"
    let SHOW_END_SESSION_IN_INAPP_NOTIFICATION = "ShowEndSessionInInAppNotification"
    let CHAT_BOT_CAROUSEL_CARD_ORIENTATION = "ChatBotCarousalCardPropertiesOrientation"
    let CHAT_BOT_CAROUSEL_CARD_IMAGE_VISIBILITY = "ChatBotCarousalCardImageVisibility"
    let CHAT_FALLBACK_DEPARTMENTS_ON_REOPEN_IF_OFFLINE = "ChatFallbackDepartmentsOnReopenIfOffline"
    let HIDE_CREDIT_CARD_MASKING_CONSENT_ALERT = "HideCreditCardMaskingConsentAlert"
    let INCLUDE_VISITOR_INFO_IN_CONVERSATION_INFO = "IncludeVisitorInfoInConversationInfo"
    let SECRET_FIELDS_PROVIDER_TIMEOUT = "SecretFieldsProviderTimeout"
    let DISPLAY_FIELDS_PROVIDER_TIMEOUT = "DisplayFieldsProviderTimeout"
    let DONT_NEED_HOMEPAGE_IN_START_FLOW = "DontNeedHomePageInStartFlow"
    // updateConfiguration keys that only Android supports. iOS has no MobilistenFlag for them.
    let ANDROID_ONLY_CONFIGURATION_KEYS: Set<String> = [
        "ConnectionUIDelayDuration",
        "StopAVLibraryInitialization",
        "FeedbackCardsDeletionExpiryDuration",
        "ReplyEnabled",
        "AllowTriggersInsideSDKChatWidget"
    ]
    func sendRCTEvent(withName eventName: String, body: Any?) {
        if hasSIQEventListener {
            print("CustomEventsEmitter emitting event: \(eventName)")
            sendEvent(withName: eventName, body: body)
        } else {
            print("CustomEventsEmitter called without listeners: \(eventName)")
        }
    }
    
    // Non-optional result types: React Native 0.89 declares these two methods non-null, and earlier
    // versions leave them unannotated. A non-optional override compiles against both.
    override func supportedEvents() -> [String] {
        return [OPERATORS_OFFLINE,
                OPERATORS_ONLINE,
                CHATVIEW_CLOSED,
                CHATVIEW_OPENED,
                HOMEVIEW_CLOSED,
                HOMEVIEW_OPENED,
                SUPPORT_CLOSED,
                SUPPORT_OPENED,
                CHAT_ATTENDED,
                CHAT_CLOSED,
                FEEDBACK_RECEIVED,
                CHAT_MISSED,
                CHAT_OPENED,
                CHAT_EXPIRED,
                RATING_RECEIVED,
                CHAT_REOPENED,
                VISITOR_IPBLOCKED,
                RE_REGISTER_PUSH,
                BOT_TRIGGER,
                PERFORM_CHATACTION,
                CUSTOMTRIGGER,
                CHAT_QUEUE_POSITION_CHANGED,
                CHAT_UNREAD_COUNT_CHANGED,
                INFO_LOG,
                WARNING_LOG,
                ERROR_LOG,
                EVENT_HANDLE_URL,
                EVENT_OPEN_URL,
                EVENT_COMPLETE_CHAT_ACTION,
                RESOURCE_ARTICLES,
                EVENT_RESOURCE_OPENED,
                EVENT_RESOURCE_CLOSED,
                EVENT_RESOURCE_LIKED,
                EVENT_RESOURCE_DISLIKED,
                LAUNCHER_VISIBILITY_MODE_ALWAYS,
                LAUNCHER_VISIBILITY_MODE_NEVER,
                LAUNCHER_VISIBILITY_MODE_WHEN_ACTIVE_CHAT,
                EVENT_HANDLE_CUSTOM_LAUNCHER_VISIBILITY,
                ACTION_SOURCE_APP,
                ACTION_SOURCE_SDK,
                EVENT_NOTIFICATION_CLICKED,
                CHAT_EVENT_LISTENER,
                KNOWLEDGEBASE_EVENT_LISTENER,
                LAUNCHER_EVENT_LISTENER,
                ZSIQ_EVENT_LISTENER,
                NOTIFICATION_EVENT_LISTENER,
                CONVERSATION_SECRET_FIELDS_REQUEST,
                CONVERSATION_DISPLAY_FIELDS_REQUEST,
                TRIGGER_DISPLAY_FIELDS_REQUEST];
    }
    
    override func constantsToExport() -> [AnyHashable : Any] {
        return [
            "OPERATORS_OFFLINE": OPERATORS_OFFLINE,
            "OPERATORS_ONLINE": OPERATORS_ONLINE,
            "CHATVIEW_CLOSED": CHATVIEW_CLOSED,
            "CHATVIEW_OPENED": CHATVIEW_OPENED,
            "HOMEVIEW_CLOSED": HOMEVIEW_CLOSED,
            "HOMEVIEW_OPENED": HOMEVIEW_OPENED,
            "SUPPORT_CLOSED": SUPPORT_CLOSED,
            "SUPPORT_OPENED": SUPPORT_OPENED,
            "CHAT_ATTENDED": CHAT_ATTENDED,
            "CHAT_CLOSED": CHAT_CLOSED,
            "FEEDBACK_RECEIVED": FEEDBACK_RECEIVED,
            "PERFORM_CHATACTION": PERFORM_CHATACTION,
            "CHAT_MISSED": CHAT_MISSED,
            "CHAT_OPENED": CHAT_OPENED,
            "RATING_RECEIVED": RATING_RECEIVED,
            "CHAT_REOPENED": CHAT_REOPENED,
            "CHAT_UNREAD_COUNT_CHANGED": CHAT_UNREAD_COUNT_CHANGED,
            "VISITOR_IPBLOCKED": VISITOR_IPBLOCKED,
            "BOT_TRIGGER": BOT_TRIGGER,
            "RE_REGISTER_PUSH": RE_REGISTER_PUSH,
            "TYPE_OPEN": TYPE_OPEN,
            "TYPE_WAITING": TYPE_WAITING,
            "TYPE_MISSED": TYPE_MISSED,
            "TYPE_CLOSED": TYPE_CLOSED,
            "TYPE_CONNECTED": TYPE_CONNECTED,
            "TYPE_ENDED": TYPE_ENDED,
            "TYPE_TRIGGERED": TYPE_TRIGGERED,
            "TYPE_PROACTIVE": TYPE_PROACTIVE,
            "CUSTOMTRIGGER": CUSTOMTRIGGER,
            "CHAT_QUEUE_POSITION_CHANGED": CHAT_QUEUE_POSITION_CHANGED,
            "INFO_LOG": INFO_LOG,
            "WARNING_LOG": WARNING_LOG,
            "ERROR_LOG": ERROR_LOG,
            "EVENT_HANDLE_URL": EVENT_HANDLE_URL,
            "EVENT_OPEN_URL": EVENT_OPEN_URL,
            "EVENT_COMPLETE_CHAT_ACTION": EVENT_COMPLETE_CHAT_ACTION,
            "RESOURCE_ARTICLES": RESOURCE_ARTICLES,
            "RESOURCE_FAQS": RESOURCE_FAQS,
            "EVENT_RESOURCE_OPENED": EVENT_RESOURCE_OPENED,
            "EVENT_RESOURCE_CLOSED": EVENT_RESOURCE_CLOSED,
            "EVENT_RESOURCE_LIKED": EVENT_RESOURCE_LIKED,
            "EVENT_RESOURCE_DISLIKED": EVENT_RESOURCE_DISLIKED,
            "LAUNCHER_VISIBILITY_MODE_ALWAYS": LAUNCHER_VISIBILITY_MODE_ALWAYS,
            "LAUNCHER_VISIBILITY_MODE_NEVER": LAUNCHER_VISIBILITY_MODE_NEVER,
            "LAUNCHER_VISIBILITY_MODE_WHEN_ACTIVE_CHAT": LAUNCHER_VISIBILITY_MODE_WHEN_ACTIVE_CHAT,
            "EVENT_HANDLE_CUSTOM_LAUNCHER_VISIBILITY": EVENT_HANDLE_CUSTOM_LAUNCHER_VISIBILITY,
            "ACTION_SOURCE_APP": ACTION_SOURCE_APP,
            "ACTION_SOURCE_SDK": ACTION_SOURCE_SDK,
            "EVENT_NOTIFICATION_CLICKED": EVENT_NOTIFICATION_CLICKED,
            "CHAT_EVENT_LISTENER": CHAT_EVENT_LISTENER,
            "KNOWLEDGEBASE_EVENT_LISTENER": KNOWLEDGEBASE_EVENT_LISTENER,
            "NOTIFICATION_EVENT_LISTENER": NOTIFICATION_EVENT_LISTENER,
            "LAUNCHER_EVENT_LISTENER": LAUNCHER_EVENT_LISTENER,
            "ZSIQ_EVENT_LISTENER": ZSIQ_EVENT_LISTENER,
            "CONVERSATION_SECRET_FIELDS_REQUEST": CONVERSATION_SECRET_FIELDS_REQUEST,
            "CONVERSATION_DISPLAY_FIELDS_REQUEST": CONVERSATION_DISPLAY_FIELDS_REQUEST
        ]
    }
    
    
    static func getEventEmitterObject(_ eventName: String, body: Any?) -> [String: Any?] {
        return [
            "event": eventName,
            "body": body
        ]
    }
    
    override func startObserving() {
        hasSIQEventListener = true
    }
    
    override func stopObserving() {
        hasSIQEventListener = false
    }
    
    func prepareResourceInformation(type: SIQResourceType, resource: SIQKnowledgeBaseResource?) -> [String: Any] {
        var resourceInformation: [String: Any] = [:]
        if let resource {
            let resourceObject = RNZohoSalesIQMobilisten.getResourceObject(resource: resource, type: type)
            resourceInformation["resource"] = resourceObject
        }
        if type == .articles {
            resourceInformation["type"] = RESOURCE_ARTICLES
        } else if type == .faqs {
            resourceInformation["type"] = RESOURCE_FAQS
        }
        return resourceInformation
    }

    // Maps a JS resource type to the native one. Returns nil for an unknown type.
    func getResourceType(_ type: String) -> SIQResourceType? {
        switch type {
        case RESOURCE_ARTICLES:
            return .articles
        case RESOURCE_FAQS:
            return .faqs
        default:
            return nil
        }
    }
    
    static func getVisitorObject(arguments: SIQVisitor) -> [String: Any] {
        var visitorDict: [String: Any] = [:]
        
        visitorDict["name"] = arguments.name ?? ""
        visitorDict["browser"] = arguments.browser ?? ""
        visitorDict["city"] = arguments.city ?? ""
        visitorDict["countryCode"] = arguments.countryCode ?? ""
        visitorDict["state"] = arguments.state ?? ""
        visitorDict["email"] = arguments.email ?? ""
        visitorDict["ip"] = arguments.ip ?? ""
        visitorDict["os"] = arguments.os ?? "iOS"
        visitorDict["phone"] = arguments.phone ?? ""
        visitorDict["region"] = arguments.region ?? ""
        visitorDict["searchEngine"] = arguments.searchEngine ?? ""
        visitorDict["searchQuery"] = arguments.searchQuery ?? ""
        
        // Android sends the visit times as strings of milliseconds since the epoch.
        if let lastVisitTime = RNZohoSalesIQMobilisten.milliseconds(arguments.lastVisitTime) {
            visitorDict["lastVisitTime"] = String(lastVisitTime)
        }
        if let firstVisitTime = RNZohoSalesIQMobilisten.milliseconds(arguments.firstVisitTime) {
            visitorDict["firstVisitTime"] = String(firstVisitTime)
        }
        if let noOfDaysVisited = arguments.noOfDaysVisited {
            visitorDict["noOfDaysVisited"] = noOfDaysVisited
        }
        if let numberOfChats = arguments.numberOfChats {
            visitorDict["numberOfChats"] = numberOfChats
        }
        if let numberOfVisits = arguments.numberOfVisits {
            visitorDict["numberOfVisits"] = numberOfVisits
        }
        if let totalTimeSpent = arguments.totalTimeSpent {
            visitorDict["totalTimeSpent"] = totalTimeSpent
        }
        
        return visitorDict
    }
    
    static func getChatActionArguments(arguments: SIQChatActionArguments, actionID: String, actionName: String) -> [String: Any] {
        var argumentsDict: [String: Any] = [:]
        argumentsDict["elementID"] = arguments.elementID ?? ""
        argumentsDict["clientActionName"] = actionName
        argumentsDict["name"] = arguments.identifier
        argumentsDict["label"] = arguments.label
        argumentsDict["uuid"] = actionID
        return argumentsDict
    }
    
    static func getErrorObject(error: NSError) -> [String: Any] {
        return ["code": error.code, "message": error.localizedDescription]
    }
    
    static func getSIQErrorObject(siqError: SIQError) -> [String: Any] {
        return ["code": siqError.code, "message": siqError.message]
    }

    // Serializes the chat that the conversation data provider receives in the shape of the native
    // Android SalesIQConversation.Chat, which the JS SalesIQChatConversation parses. The iOS delegate
    // gives the older SIQVisitorChat, which has no custom conversation ID, media, message type, message
    // sender ID, sent-by-visitor flag, or message status.
    // Chat.getList uses it too. It exists only until the native Chat.getList returns
    // SalesIQConversation, and then the bridge serializes that result directly.
    static func getChatConversationObject(chat: SIQVisitorChat?) -> [String: Any] {
        var conversation: [String: Any] = [:]
        guard let chat = chat, let id = chat.referenceID else {
            return conversation
        }
        conversation["type"] = "chat"
        conversation["id"] = id
        conversation["question"] = chat.question
        conversation["attenderId"] = chat.attenderID
        conversation["attenderName"] = chat.attenderName
        conversation["attenderEmail"] = chat.attenderEmail
        conversation["departmentName"] = chat.departmentName
        conversation["isBotAttender"] = chat.isBotAttender
        switch chat.status {
        case .waiting:
            conversation["status"] = "WAITING"
        case .triggered:
            conversation["status"] = "TRIGGERED"
        case .proactive:
            conversation["status"] = "PROACTIVE"
        case .open, .connected:
            // The SDK reports a stored open chat as connected, so an open chat is CONNECTED.
            conversation["status"] = "CONNECTED"
        case .missed:
            conversation["status"] = "MISSED"
        case .closed, .ended:
            conversation["status"] = "CLOSED"
        default:
            break
        }
        conversation["feedback"] = chat.feedback
        conversation["rating"] = chat.rating
        conversation["unreadCount"] = chat.unreadCount
        conversation["queuePosition"] = chat.queuePosition
        let message = chat.lastMessage
        if message.text != nil || message.sender != nil || message.file != nil || message.time != nil {
            var lastMessage: [String: Any] = [:]
            lastMessage["sender"] = message.sender
            lastMessage["text"] = message.text
            lastMessage["time"] = milliseconds(message.time)
            lastMessage["isRead"] = message.isRead
            if let file = message.file {
                var fileDictionary: [String: Any] = [:]
                fileDictionary["name"] = file.name
                fileDictionary["contentType"] = file.contentType
                fileDictionary["comment"] = file.comment
                fileDictionary["size"] = file.size
                lastMessage["file"] = fileDictionary
            }
            conversation["lastSalesIQMessage"] = lastMessage
        }
        return conversation
    }

    static func getChatObject(chat: SIQVisitorChat) -> [String: Any] {
        var chatDict: [String: Any] = [:]
        
        if let id = chat.referenceID {
            chatDict["id"] = id
            
            if let attenderEmail = chat.attenderEmail {
                chatDict["attenderEmail"] = attenderEmail
            }
            if let attenderID = chat.attenderID {
                chatDict["attenderID"] = attenderID
            }
            if let attenderName = chat.attenderName {
                chatDict["attenderName"] = attenderName
            }
            if let departmentName = chat.departmentName {
                chatDict["departmentName"] = departmentName
            }
            
            chatDict["isBotAttender"] = chat.isBotAttender
            
            if let question = chat.question {
                chatDict["question"] = question
            }
            
            if let feedback = chat.feedback {
                chatDict["feedback"] = feedback
            }
            
            if let rating = chat.rating {
                chatDict["rating"] = rating
            }
            
            switch chat.status {
            case .triggered:
                chatDict["status"] = sharedInstance.TYPE_TRIGGERED
            case .proactive:
                chatDict["status"] = sharedInstance.TYPE_PROACTIVE
            case .connected:
                chatDict["status"] = sharedInstance.TYPE_CONNECTED
            case .waiting:
                chatDict["status"] = sharedInstance.TYPE_WAITING
            case .missed:
                chatDict["status"] = sharedInstance.TYPE_MISSED
            case .closed:
                chatDict["status"] = sharedInstance.TYPE_CLOSED
            default:
                break
            }
            
            let lastMessage = chat.lastMessage
            var recentMessageDict: [String: Any] = [:]
            var fileMessageDict: [String: Any] = [:]
            
            if let file = lastMessage.file {
                fileMessageDict["name"] = file.name
                fileMessageDict["content_type"] = file.contentType
                fileMessageDict["comment"] = file.comment
                fileMessageDict["size"] = file.size
                if let fileComment = file.comment {
                    chatDict["lastMessage"] = file.contentType + ":" + fileComment
                } else {
                    chatDict["lastMessage"] = file.contentType
                }
            } else if let text = lastMessage.text {
                chatDict["lastMessage"] = text
                recentMessageDict["text"] = text
            }
            
            recentMessageDict["file"] = fileMessageDict
            
            if let sender = lastMessage.sender {
                chatDict["lastMessageSender"] = sender
                recentMessageDict["sender"] = sender
            }
            
            // Android sends the message time as a string of milliseconds since the epoch.
            if let messageTime = RNZohoSalesIQMobilisten.milliseconds(lastMessage.time) {
                chatDict["lastMessageTime"] = String(messageTime)
                recentMessageDict["time"] = String(messageTime)
            }
            
            recentMessageDict["is_read"] = lastMessage.isRead
            
            chatDict["recentMessage"] = recentMessageDict
            
            chatDict["unreadCount"] = chat.unreadCount
            
            let queuePosition = chat.queuePosition
            if queuePosition > 0 {
                chatDict["queuePosition"] = queuePosition
            }
        }
        
        return chatDict
    }
    
    // Times go to JS in milliseconds since the epoch, as on Android.
    static func milliseconds(_ date: Date?) -> Int64? {
        guard let date = date else { return nil }
        return Int64((date.timeIntervalSince1970 * 1000).rounded())
    }

    // Serializes a Knowledge Base resource in the shape of the native Android Resource sealed class:
    // an ARTICLE with title and content, or an FAQ with title, defaultQuestion, and answer. iOS gives an
    // FAQ's question in title and its answer in content, and has no alternate questions.
    static func getResourceObject(resource: SIQKnowledgeBaseResource, type: SIQResourceType) -> [String: Any] {
        var resourceDictionary: [String: Any] = [:]
        guard let resourceID = resource.id else {
            return resourceDictionary
        }
        resourceDictionary["id"] = resourceID

        if let category = resource.category {
            var resourceCategory: [String: Any] = [:]
            resourceCategory["id"] = category.id
            resourceCategory["name"] = category.name
            resourceDictionary["category"] = resourceCategory
        }
        resourceDictionary["departmentId"] = resource.departmentId
        if let language = resource.language {
            var resourceLanguage: [String: Any] = [:]
            resourceLanguage["code"] = language.code
            resourceLanguage["id"] = language.id
            resourceDictionary["language"] = resourceLanguage
        }
        resourceDictionary["creator"] = getResourceUserObject(resource.creator)
        resourceDictionary["modifier"] = getResourceUserObject(resource.modifier)
        resourceDictionary["createdTime"] = milliseconds(resource.createdTime)
        resourceDictionary["modifiedTime"] = milliseconds(resource.modifiedTime)
        resourceDictionary["publicUrl"] = resource.publicUrl
        if let stats = resource.stats {
            // Android reports -1 for a count that is not available.
            resourceDictionary["stats"] = [
                "disliked": stats.disliked?.intValue ?? -1,
                "liked": stats.liked?.intValue ?? -1,
                "used": stats.used?.intValue ?? -1,
                "viewed": stats.viewed?.intValue ?? -1
            ]
        }
        switch resource.ratedType {
        case .liked:
            resourceDictionary["ratedType"] = "liked"
        case .disliked:
            resourceDictionary["ratedType"] = "disliked"
        default:
            break
        }
        resourceDictionary["title"] = resource.title
        if type == .faqs {
            resourceDictionary["type"] = "FAQ"
            resourceDictionary["defaultQuestion"] = resource.title
            resourceDictionary["answer"] = resource.content
        } else {
            resourceDictionary["type"] = "ARTICLE"
            resourceDictionary["content"] = resource.content
        }
        return resourceDictionary
    }

    // A person linked to a resource, in the shape of the native Android Resource.User.
    static func getResourceUserObject(_ user: SIQArticleUser?) -> [String: Any]? {
        guard let user = user, let userID = user.id else { return nil }
        var userDictionary: [String: Any] = ["id": userID]
        userDictionary["displayName"] = user.displayName
        userDictionary["email"] = user.email
        userDictionary["imageUrl"] = user.imageUrl
        userDictionary["name"] = user.name
        return userDictionary
    }

    // A Knowledge Base category, in the shape of the native Android ResourceCategory. Android reports -1
    // for a number that is not available.
    static func getCategoryObject(category: SIQKnowledgeBaseCategory) -> [String: Any] {
        var categoryDictionary: [String: Any] = [:]
        categoryDictionary["id"] = category.id ?? ""
        categoryDictionary["count"] = category.count?.intValue ?? -1
        categoryDictionary["resourceModifiedTime"] = milliseconds(category.resourceModifiedTime)
        categoryDictionary["childrenCount"] = category.childrenCount?.intValue ?? -1
        categoryDictionary["departmentId"] = category.departmentId
        categoryDictionary["order"] = category.order?.intValue ?? -1
        categoryDictionary["parentCategoryId"] = category.parentCategoryId
        categoryDictionary["name"] = category.name
        return categoryDictionary
    }

    static func getResourceList(resources: [SIQKnowledgeBaseResource], type: SIQResourceType) -> [[String: Any]] {
        return resources.map { getResourceObject(resource: $0, type: type) }
    }

    static func getCategoryList(categories: [SIQKnowledgeBaseCategory]) -> [[String: Any]] {
        return categories.map { getCategoryObject(category: $0) }
    }

    static func getDepartmentObject(argument: SIQDepartment) -> [String: Any] {
        return [
            "id": argument.id,
            "name": argument.name,
            "available": argument.available
        ]
    }
    
    static func getDepartmentList(departments: [SIQDepartment]) -> [[String: Any]] {
        return departments.map { getDepartmentObject(argument: $0) }
    }
    
    static func getChatList(chats: [SIQVisitorChat]) -> [[String: Any]] {
        return chats.map { getChatObject(chat: $0) }
    }
    
    static func enablePush(token: String, isTestDevice: Bool, isProductionMode: Bool) {
        let mode: APNSMode = isProductionMode ? .production : .sandbox
        ZohoSalesIQ.enablePush(token, isTestDevice: isTestDevice, mode: mode)
    }
    
    static func processNotificationWithInfo(info: [AnyHashable : Any]) {
        ZohoSalesIQ.processNotificationWithInfo(info)
    }

    static func handleNotificationResponse(info: [AnyHashable : Any]) {
        ZohoSalesIQ.handleNotificationResponse(info)
    }
    
    static func isMobilistenNotification(info: [AnyHashable : Any]) -> Bool {
        return ZohoSalesIQ.isMobilistenNotification(info)
    }
    
    static func handleNotificationAction(info: [AnyHashable : Any], response: String) {
        ZohoSalesIQ.handleNotificationAction(info, response: response)
    }

    @MainActor
    static func handlePushNotificationAction(actionIdentifier: String? = nil, userInfo: [AnyHashable : Any], responseText: String? = nil, completion: @escaping () -> Void) {
        ZohoSalesIQ.handlePushNotificationAction(actionIdentifier: actionIdentifier, userInfo: userInfo, responseText: responseText, completion: completion)
    }

    private func getNotificationActionPayload(_ payload: Any?) -> [String: Any] {
        var resultMap: [String: Any] = [:]
        
        guard let payload = payload else {
            print("payload object is nil")
            return resultMap
        }
        
        if let chatPayload = payload as? SalesIQChatNotificationPayload {
            resultMap["type"] = "chat"
            resultMap["payload"] = chatPayload.toDictionary()
        } else if let endChatPayload = payload as? SalesIQEndChatNotificationPayload {
            resultMap["type"] = "endChatDetails"
            resultMap["payload"] = endChatPayload.toDictionary()
        } else if let visitorHistoryPayload = payload as? SalesIQVisitorHistoryNotificationPayload {
            resultMap["type"] = "visitorHistory"
            resultMap["payload"] = visitorHistoryPayload.toDictionary()
        }
        
        return resultMap
    }
    
    
    //MARK: Delegate functions
    
    func agentsOffline() {
        if hasSIQEventListener {
            sendRCTEvent(withName:ZSIQ_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(OPERATORS_OFFLINE, body: nil))
            // DEPRECATED
            sendRCTEvent(withName:OPERATORS_OFFLINE, body: nil)
            
        }
    }
    
    func agentsOnline() {
        if hasSIQEventListener {
            sendRCTEvent(withName:ZSIQ_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(OPERATORS_ONLINE, body: nil))
        }
    }
    
    func chatViewClosed(id: String?) {
        if hasSIQEventListener {
            sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(CHATVIEW_CLOSED, body: ["id": id]))
        }
    }
    
    func chatViewOpened(id: String?) {
        if hasSIQEventListener {
            sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(CHATVIEW_OPENED, body: ["id": id]))
        }
    }
    
    func homeViewClosed() {
        if hasSIQEventListener {
            sendRCTEvent(withName:HOMEVIEW_CLOSED, body: nil)
        }
    }
    
    func homeViewOpened() {
        if hasSIQEventListener {
            sendRCTEvent(withName:HOMEVIEW_OPENED, body: nil)
        }
    }
    
    func supportClosed() {
        if hasSIQEventListener {
            sendRCTEvent(withName:ZSIQ_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(SUPPORT_CLOSED, body: nil))
        }
    }
    
    func supportOpened() {
        if hasSIQEventListener {
            sendRCTEvent(withName:ZSIQ_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(SUPPORT_OPENED, body: nil))
        }
    }
    
    func chatAttended(chat: SIQVisitorChat?) {
        if hasSIQEventListener, let chat {
            sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(CHAT_ATTENDED, body: RNZohoSalesIQMobilisten.getChatObject(chat: chat)))
        }
    }
    
    func chatClosed(chat: SIQVisitorChat?) {
        if hasSIQEventListener, let chat {
            sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(CHAT_CLOSED, body: RNZohoSalesIQMobilisten.getChatObject(chat: chat)))
        }
    }
    
    func chatFeedbackRecieved(chat: SIQVisitorChat?) {
        if hasSIQEventListener, let chat {
            sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(FEEDBACK_RECEIVED, body: RNZohoSalesIQMobilisten.getChatObject(chat: chat)))
        }
    }
    
    func chatMissed(chat: SIQVisitorChat?) {
        if hasSIQEventListener, let chat {
            sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(CHAT_MISSED, body: RNZohoSalesIQMobilisten.getChatObject(chat: chat)))
        }
    }
    
    func chatOpened(chat: SIQVisitorChat?) {
        if hasSIQEventListener, let chat {
            sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(CHAT_OPENED, body: RNZohoSalesIQMobilisten.getChatObject(chat: chat)))
        }
    }
    
    func chatExpired(chat: SIQVisitorChat?) {
        if hasSIQEventListener, let chat {
            sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(CHAT_EXPIRED, body: RNZohoSalesIQMobilisten.getChatObject(chat: chat)))
        }
    }
    
    func chatQueuePositionChanged(chat: SIQVisitorChat?) {
        if hasSIQEventListener, let chat {
            sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(CHAT_QUEUE_POSITION_CHANGED, body: RNZohoSalesIQMobilisten.getChatObject(chat: chat)))
        }
    }
    
    func chatRatingRecieved(chat: SIQVisitorChat?) {
        if hasSIQEventListener, let chat {
            sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(RATING_RECEIVED, body: RNZohoSalesIQMobilisten.getChatObject(chat: chat)))
        }
    }
    
    func chatReopened(chat: SIQVisitorChat?) {
        if hasSIQEventListener, let chat {
            sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(CHAT_REOPENED, body: RNZohoSalesIQMobilisten.getChatObject(chat: chat)))
        }
    }
    
    func unreadCountChanged(_ count: Int) {
        if hasSIQEventListener {
            sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(CHAT_UNREAD_COUNT_CHANGED, body: ["count": count]))
        }
    }
    
    func visitorIPBlocked() {
        if hasSIQEventListener {
            sendRCTEvent(withName:ZSIQ_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(VISITOR_IPBLOCKED, body: nil))
        }
    }
    
    func shouldOpenURL(_ url: URL, in chat: SIQVisitorChat?) -> Bool {
        var chatDict = RNZohoSalesIQMobilisten.getChatObject(chat: chat!)
        chatDict["url"] = url.absoluteString
        sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(EVENT_HANDLE_URL, body: ["chat": chatDict, "url": url.absoluteString]))
        return handleURI
    }
    
    func handleTrigger(name: String, visitorInformation: SIQVisitor) {
        if hasSIQEventListener {
            let triggerInformation: [String: Any] = ["triggerName": name, "visitorInformation": RNZohoSalesIQMobilisten.getVisitorObject(arguments: visitorInformation)]
            sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(CUSTOMTRIGGER, body: triggerInformation))
        }
    }
    
    func handleBotTrigger() {
        if hasSIQEventListener {
            sendRCTEvent(withName:CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(BOT_TRIGGER, body: NSNull()))
        }
    }

    func shouldReRegisterPushNotification() {
        if hasSIQEventListener {
            sendRCTEvent(withName:ZSIQ_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(RE_REGISTER_PUSH, body: nil))
        }
    }
    
    func handleResourceOpened(_ type: SIQResourceType, resource: SIQKnowledgeBaseResource?) {
        if hasSIQEventListener {
            let resourceInformation = prepareResourceInformation(type: type, resource: resource)
            sendRCTEvent(withName:KNOWLEDGEBASE_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(EVENT_RESOURCE_OPENED, body: resourceInformation))
        }
    }
    
    func handleResourceClosed(_ type: SIQResourceType, resource: SIQKnowledgeBaseResource?) {
        if hasSIQEventListener {
            let resourceInformation = prepareResourceInformation(type: type, resource: resource)
            sendRCTEvent(withName:KNOWLEDGEBASE_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(EVENT_RESOURCE_CLOSED, body: resourceInformation))
        }
    }
    
    func handleResourceLiked(_ type: SIQResourceType, resource: SIQKnowledgeBaseResource?) {
        if hasSIQEventListener {
            let resourceInformation = prepareResourceInformation(type: type, resource: resource)
            sendRCTEvent(withName:KNOWLEDGEBASE_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(EVENT_RESOURCE_LIKED, body: resourceInformation))
        }
    }
    
    func handleResourceDisliked(_ type: SIQResourceType, resource: SIQKnowledgeBaseResource?) {
        if hasSIQEventListener {
            let resourceInformation = prepareResourceInformation(type: type, resource: resource)
            sendRCTEvent(withName:KNOWLEDGEBASE_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(EVENT_RESOURCE_DISLIKED, body: resourceInformation))
        }
    }
    
    func handleCustomLauncherVisibility(_ visible: Bool) {
        if hasSIQEventListener {
            sendRCTEvent(withName:LAUNCHER_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(EVENT_HANDLE_CUSTOM_LAUNCHER_VISIBILITY, body: ["visible": visible]))
        }
    }
    
    func handleNotificationAction(_ payload: SalesIQNotificationPayload?) {
        if hasSIQEventListener {
            let resultMap = getNotificationActionPayload(payload)
            sendRCTEvent(withName:NOTIFICATION_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(EVENT_NOTIFICATION_CLICKED, body: resultMap))
        }
    }
    
    // MARK: - Conversation Delegate Methods
    func getSecretFields(chat: SIQVisitorChat?, completion: @escaping ([String : Any]) -> Void) -> [String : Any]? {
        // Serialize all access to the flag and the pending-completions dictionary on the
        // main thread, matching setDataProvider and the sendEvent response handler.
        RNZohoSalesIQMobilisten.mainThread {
            // The SDK asks for both halves when the delegate is set. A half that the app did not
            // provide answers right away with no fields, so the SDK does not wait for its timeout.
            guard self.isSecretFieldsEnabled else {
                completion([:])
                return
            }

            let requestId = UUID().uuidString
            self.pendingSecretFieldsCompletions[requestId] = completion
            let chatDict = RNZohoSalesIQMobilisten.getChatConversationObject(chat: chat)
            self.sendRCTEvent(withName: self.CONVERSATION_SECRET_FIELDS_REQUEST, body: ["requestId": requestId, "chat": chatDict])
        }

        return nil
    }

    func getDisplayFields(chat: SIQVisitorChat?, completion: @escaping ([String : Any]) -> Void) -> [String : Any]? {
        // Serialize all access to the flag and the pending-completions dictionary on the
        // main thread, matching setDataProvider and the sendEvent response handler.
        RNZohoSalesIQMobilisten.mainThread {
            guard self.isDisplayFieldsEnabled else {
                completion([:])
                return
            }

            let requestId = UUID().uuidString
            self.pendingDisplayFieldsCompletions[requestId] = completion
            let chatDict = RNZohoSalesIQMobilisten.getChatConversationObject(chat: chat)
            self.sendRCTEvent(withName: self.CONVERSATION_DISPLAY_FIELDS_REQUEST, body: ["requestId": requestId, "chat": chatDict])
        }

        return nil
    }

    // MARK: - Trigger Delegate Methods
    // Bridges the SDK's trigger display-field requests to JS, the same way as the conversation
    // provider. Returning nil tells the SDK to wait for the asynchronous completion, up to its
    // display-fields timeout.
    func getDisplayFields(trigger: SalesIQTrigger, completion: @escaping ([String : Any]) -> Void) -> [String : Any]? {
        RNZohoSalesIQMobilisten.mainThread {
            guard self.isTriggerDisplayFieldsEnabled else {
                completion([:])
                return
            }

            let requestId = UUID().uuidString
            self.pendingTriggerDisplayFieldsCompletions[requestId] = completion
            // Drop a request that JS never answers, for example after a reload. The SDK stops waiting
            // long before, after its own timeout, so the completion is not called here.
            DispatchQueue.main.asyncAfter(deadline: .now() + RNZohoSalesIQMobilisten.pendingFieldsRequestLifetime) {
                self.pendingTriggerDisplayFieldsCompletions.removeValue(forKey: requestId)
            }
            self.sendRCTEvent(withName: self.TRIGGER_DISPLAY_FIELDS_REQUEST, body: ["requestId": requestId, "trigger": RNZohoSalesIQMobilisten.getTriggerObject(trigger)])
        }

        return nil
    }

    // The JS SalesIQTrigger shape: the source, plus the page title, action name, and custom chat ID
    // when they are set. The same as on Android.
    static func getTriggerObject(_ trigger: SalesIQTrigger) -> [String: Any] {
        var triggerDict: [String: Any] = [:]
        switch trigger.source {
        case .landedOnApp:
            triggerDict["source"] = "LANDED_ON_APP"
        case .accessedPage(let pageTitle):
            triggerDict["source"] = "ACCESSED_PAGE"
            triggerDict["pageTitle"] = pageTitle
        case .clickedOnChatWidget:
            triggerDict["source"] = "CLICKED_ON_CHAT_WIDGET"
        case .performedCustomAction(let actionName):
            triggerDict["source"] = "PERFORMED_CUSTOM_ACTION"
            triggerDict["actionName"] = actionName
        @unknown default:
            break
        }
        triggerDict["customChatId"] = trigger.customChatID
        return triggerDict
    }

    //MARK: Delegate functions ends here
    
    
    class func mainThread(_ block: @escaping ()->Void){
        if Thread.isMainThread{
            block()
        }else {
            DispatchQueue.main.async(execute: block)
        }
    }
    
    //MARK: RCT APIs starts here
    
    @objc(init:accessKey:)
    func `init`(_ appKey: String, accessKey: String) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.setPlatform(platform: "ReactNative")
            ZohoSalesIQ.initWithAppKey(appKey, accessKey: accessKey, authProvider: nil)
            ZohoSalesIQ.delegate = self
            ZohoSalesIQ.Chat.delegate = self
            ZohoSalesIQ.KnowledgeBase.delegate = self
            ZohoSalesIQ.Conversation.delegate = self
            self.performAdditionalSetup()
        }
    }

    @objc(initWithCallback:accessKey:initCallback:)
    func initWithCallback(_ appKey: String, accessKey: String, callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.setPlatform(platform: "ReactNative")
            ZohoSalesIQ.initWithAppKey(appKey, accessKey: accessKey, authProvider: nil) { error in
                let success = error == nil
                callback([success])
            }
            ZohoSalesIQ.delegate = self
            ZohoSalesIQ.Chat.delegate = self
            ZohoSalesIQ.KnowledgeBase.delegate = self
            ZohoSalesIQ.Conversation.delegate = self
            self.performAdditionalSetup()
        }
    }

    // MARK: - initialize
    @MainActor @objc
    func initialize(_ configuration: [String: Any], resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            let appKey = configuration["appKey"] as? String ?? ""
            let accessKey = configuration["accessKey"] as? String ?? ""

            // `fonts` has no equivalent configuration hook in the iOS native SDK.
            // Visitor authentication (registered or guest) is intentionally not handled here —
            // it will be provided by a dedicated upcoming API rather than via SalesIQConfiguration.
            ZohoSalesIQ.setPlatform(platform: "ReactNative")
            ZohoSalesIQ.initWithAppKey(appKey, accessKey: accessKey, authProvider: nil) { error in
                if error == nil {
                    resolve(true)
                } else {
                    reject("-500","❌ MOBILISTEN » INITIALIZATION FAILED", nil)
                }
            }
            ZohoSalesIQ.delegate = self
            ZohoSalesIQ.Chat.delegate = self
            ZohoSalesIQ.KnowledgeBase.delegate = self
            ZohoSalesIQ.Conversation.delegate = self
            self.performAdditionalSetup()
        }
    }
    
    @objc(categorizeKnowledgeBase:shouldCategorize:)
    func categorizeKnowledgeBase(_ type: String, shouldCategorize: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            if let resourceType = self.getResourceType(type) {
                ZohoSalesIQ.KnowledgeBase.categorize(resourceType, enable: shouldCategorize)
            }
        }
    }
    
    @objc(clearLogsForiOS)
    func clearLogsForiOS() {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Logger.clear()
        }
    }
    
    @objc(combineKnowledgeBaseDepartments:merge:)
    func combineKnowledgeBaseDepartments(_ type: String, merge: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            if let resourceType = self.getResourceType(type) {
                ZohoSalesIQ.KnowledgeBase.combineDepartments(resourceType, enable: merge)
            }
        }
    }

    @objc(dismissUI)
    func dismissUI() {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.dismissUI()
        }
    }
    
    @objc(enableDragToDismiss:)
    func enableDragToDismiss(_ enable: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Launcher.enableDragToDismiss(enable)
        }
    }
    
    @objc(enableInAppNotification:)
    func enableInAppNotification(_ enabled: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.setVisibility(.inAppNotifications, visible: enabled)
        }
    }
    
    @objc(end:resolver:rejecter:)
    func end(_ refID: String, resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.endSession(referenceID: refID)
            resolve(nil)
        }
    }
    
    @objc(fetchAttenderImage:defaultImage:imageCallback:)
    func fetchAttenderImage(_ id: String, fetchDefault: Bool, callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            let chat = SIQVisitorChat()
            chat.attenderID = id
            ZohoSalesIQ.Chat.fetchAttenderImage(chat: chat, fetchDefaultImage: fetchDefault) { error, image in
                if let error = error {
                    callback([RNZohoSalesIQMobilisten.getErrorObject(error: error), ""])
                } else if let base64String = image?.pngData()?.base64EncodedString() {
                    callback([NSNull(), base64String])
                }
            }
        }
    }

    @objc(getChat:callback:)
    func getChat(_ chatId: String, callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.get(chatID: chatId) { error, chat in
                if let error = error {
                    let errorDictionary = RNZohoSalesIQMobilisten.getSIQErrorObject(siqError: error)
                    callback([errorDictionary, NSNull()])
                } else if let chat = chat {
                    let chatDict = RNZohoSalesIQMobilisten.getChatObject(chat: chat)
                    callback([NSNull(), chatDict])
                } else {
                    // Success with no conversation object (e.g. queued): resolve with null so the
                    // JS promise/callback always settles instead of hanging forever.
                    callback([NSNull(), NSNull()])
                }
            }
        }
    }
    
    @objc(getChatUnreadCount:)
    func getChatUnreadCount(callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            let unreadCount = ZohoSalesIQ.Chat.getUnreadMessageCount()
            callback([unreadCount])
        }
    }
    
    @objc(getChats:)
    func getChats(callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.getList(filter: .all) { error, chats in
                if let error = error {
                    let errorDictionary = RNZohoSalesIQMobilisten.getErrorObject(error: error)
                    callback([errorDictionary, ""])
                } else {
                    if let chats {
                        let chatsArray = RNZohoSalesIQMobilisten.getChatList(chats: chats)
                        callback([NSNull(), chatsArray])
                    }
                }
            }
        }
    }

    @objc(getChatsList:resolver:rejecter:)
    func getChatsList(_ status: String?, resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            var filter: ChatStatus = .all
            if let status {
                switch status {
                case self.TYPE_OPEN: filter = .open
                case self.TYPE_CONNECTED: filter = .connected
                case self.TYPE_WAITING: filter = .waiting
                case self.TYPE_MISSED: filter = .missed
                case self.TYPE_CLOSED: filter = .closed
                case self.TYPE_ENDED: filter = .ended
                case self.TYPE_TRIGGERED: filter = .triggered
                case self.TYPE_PROACTIVE: filter = .proactive
                default:
                    reject("-1007", "Invalid chat status: \(status)", nil)
                    return
                }
            }
            ZohoSalesIQ.Chat.getList(filter: filter) { error, chats in
                if let error = error {
                    reject("\(error.code)", error.localizedDescription, error)
                } else {
                    // Chat.getList returns SalesIQConversation maps. The native SDK still returns
                    // SIQVisitorChat, so the bridge converts each chat. A chat without an ID is skipped.
                    var conversations: [[String: Any]] = []
                    for chat in chats ?? [] {
                        let conversation = RNZohoSalesIQMobilisten.getChatConversationObject(chat: chat)
                        if conversation.isEmpty {
                            print("MobilistenPlugin - Chat.getList skipped a chat without an ID")
                        } else {
                            conversations.append(conversation)
                        }
                    }
                    resolve(conversations)
                }
            }
        }
    }

    @objc(getChatsWithFilter:listCallback:)
    func getChatsWithFilter(_ status: String, callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            var chatStatus: ChatStatus = .all
            switch status {
            case self.TYPE_OPEN: chatStatus = .open
            case self.TYPE_CONNECTED: chatStatus = .connected
            case self.TYPE_WAITING: chatStatus = .waiting
            case self.TYPE_MISSED: chatStatus = .missed
            case self.TYPE_CLOSED: chatStatus = .closed
            case self.TYPE_ENDED: chatStatus = .ended
            case self.TYPE_TRIGGERED: chatStatus = .triggered
            case self.TYPE_PROACTIVE: chatStatus = .proactive
            default:
                let errorDictionary: [String: Any] = ["code": 604, "message": "invalid filter type"]
                callback([errorDictionary, ""])
                return
            }
            ZohoSalesIQ.Chat.getList(filter: chatStatus) { error, chats in
                if let error = error {
                    let errorDictionary = RNZohoSalesIQMobilisten.getErrorObject(error: error)
                    callback([errorDictionary, ""])
                } else {
                    if let chats {
                        let chatsArray = RNZohoSalesIQMobilisten.getChatList(chats: chats)
                        callback([NSNull(), chatsArray])
                    }
                }
            }
        }
    }
    
    @objc(getDepartments:)
    func getDepartments(callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.getDepartments { error, departments in
                if let error = error {
                    let errorDictionary = RNZohoSalesIQMobilisten.getErrorObject(error: error)
                    callback([errorDictionary, ""])
                } else {
                    if let departments {
                        let departmentsArray = RNZohoSalesIQMobilisten.getDepartmentList(departments: departments)
                        callback([NSNull(), departmentsArray])
                    }
                }
            }
        }
    }
    
    @objc(getKnowledgeBaseCategories:departmentID:parentCategoryID:callback:)
    func getKnowledgeBaseCategories(_ type: String, departmentId: String?, parentCategoryId: String?, callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            if let resourceType = self.getResourceType(type) {
                ZohoSalesIQ.KnowledgeBase.getCategories(resourceType, departmentId: departmentId, parentCategoryId: parentCategoryId) { success, error, categories in
                    if let error = error {
                        let errorDictionary = RNZohoSalesIQMobilisten.getSIQErrorObject(siqError: error)
                        callback([errorDictionary, NSNull()])
                    } else {
                        if let categories {
                            let categoryArray = RNZohoSalesIQMobilisten.getCategoryList(categories: categories)
                            callback([NSNull(), categoryArray])
                        }
                    }
                }
            } else {
                callback([["code": "-100", "message": "Invalid resource type"], NSNull()])
            }
        }
    }
    
    @objc(getKnowledgeBaseResourceDepartments:)
    func getKnowledgeBaseResourceDepartments(callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.KnowledgeBase.getResourceDepartments { error, departments in
                if let departments = departments {
                    // Android's ResourceDepartment has a non-null ID and name.
                    let departmentsArray = departments.map {
                        ["id": $0.id ?? "", "name": $0.name ?? ""]
                    }
                    callback([NSNull(), departmentsArray])
                } else {
                    if let error {
                        let errorDictionary = RNZohoSalesIQMobilisten.getSIQErrorObject(siqError: error)
                        callback([errorDictionary, NSNull()])
                    }
                }
            }
        }
    }
    
    @objc(getKnowledgeBaseResources:departmentID:parentCategoryID:page:limit:searchKey:callback:)
    func getKnowledgeBaseResources(_ type: String, departmentId: String?, parentCategoryId: String?, page: Double, limit: Double, searchKey: String?, callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            if let resourceType = self.getResourceType(type) {
                ZohoSalesIQ.KnowledgeBase.getResources(resourceType, departmentId: departmentId, parentCategoryId: parentCategoryId, searchKey: searchKey, page: Int(page), limit: Int(limit)) { success, error, resources, moreDataAvailable in
                    let available = NSNumber(value: moreDataAvailable)
                    if let error = error {
                        let errorDictionary = RNZohoSalesIQMobilisten.getSIQErrorObject(siqError: error)
                        callback([errorDictionary, NSNull(), available])
                    } else {
                        if let resources {
                            let resourceArray = RNZohoSalesIQMobilisten.getResourceList(resources: resources, type: resourceType)
                            callback([NSNull(), resourceArray, available])
                        }
                    }
                }
            } else {
                callback([["code": "-100", "message": "Invalid resource type"], NSNull()])
            }
        }
    }

    @objc(getKnowledgeBaseSingleResource:id:callback:)
    func getKnowledgeBaseSingleResource(_ type: String, articleID: String, callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            if let resourceType = self.getResourceType(type) {
                ZohoSalesIQ.KnowledgeBase.getSingleResource(resourceType, id: articleID) { success, error, resource in
                    if let error = error {
                        let errorDictionary = RNZohoSalesIQMobilisten.getSIQErrorObject(siqError: error)
                        callback([errorDictionary, NSNull()])
                    } else if let resource = resource {
                        let resourceObject = RNZohoSalesIQMobilisten.getResourceObject(resource: resource, type: resourceType)
                        callback([NSNull(), resourceObject])
                    }
                }
            } else {
                callback([["code": "-100", "message": "Invalid resource type"], NSNull()])
            }
        }
    }
    
    @objc(getNotificationPayload:callback:)
    func getNotificationPayload(_ payload: [String: Any], callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Notification.getPayload(payload) { completionObject in
                var resultMap: [String: Any] = [:]
                if let chatPayload = completionObject as? SalesIQChatNotificationPayload {
                    resultMap["type"] = "chat"
                    resultMap["payload"] = chatPayload.toDictionary()
                } else if let endChatPayload = completionObject as? SalesIQEndChatNotificationPayload {
                    resultMap["type"] = "endChatDetails"
                    resultMap["payload"] = endChatPayload.toDictionary()
                } else if let visitorHistoryPayload = completionObject as? SalesIQVisitorHistoryNotificationPayload {
                    resultMap["type"] = "visitorHistory"
                    resultMap["payload"] = visitorHistoryPayload.toDictionary()
                }
                callback([resultMap])
            }
        }
    }
    
    @objc(hideQueueTime:)
    func hideQueueTime(_ show: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.hideQueueTime(show)
        }
    }
    
    @objc(isChatEnabled:)
    func isChatEnabled(callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            let chatEnabled = ZohoSalesIQ.Chat.isEnabled
            callback([chatEnabled])
        }
    }
    
    @objc(isKnowledgeBaseEnabled:callback:)
    func isKnowledgeBaseEnabled(_ type: String, callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            if let resourceType = self.getResourceType(type) {
                let enabled = ZohoSalesIQ.KnowledgeBase.isEnabled(resourceType)
                callback([enabled])
            } else {
                callback([false])
            }
        }
    }
    
    @objc(isLoggerEnabled:)
    func isLoggerEnabled(callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            let logEnabled = ZohoSalesIQ.Logger.isEnabled
            callback([logEnabled])
        }
    }
    
    @objc(isMultipleOpenChatRestricted:)
    func isMultipleOpenChatRestricted(callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            let restricted = ZohoSalesIQ.Chat.multipleOpenRestricted
            callback([restricted])
        }
    }
    
    @objc(isSDKMessage:callback:)
    func isSDKMessage(_ payload: [String: Any], callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            let isSDKMessage = RNZohoSalesIQMobilisten.isMobilistenNotification(info: payload)
            callback([NSNumber(value: isSDKMessage)])
        }
    }

    @objc(openKnowledgeBase:id:callback:)
    func openKnowledgeBase(_ type: String, articleID: String, callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            if let resourceType = self.getResourceType(type) {
                ZohoSalesIQ.KnowledgeBase.open(resourceType, id: articleID) { success, error in
                    let succeeded = NSNumber(value: success)
                    if let error = error {
                        let errorDictionary = RNZohoSalesIQMobilisten.getSIQErrorObject(siqError: error)
                        callback([errorDictionary, succeeded])
                    } else {
                        callback([NSNull(), succeeded])
                    }
                }
            } else {
                callback([["code": "-100", "message": "Invalid resource type"], NSNull()])
            }
        }
    }

    @objc(processNotificationMessage:)
    func processNotificationMessage(_ extras: [String: Any]) {
        // No-op on iOS. SalesIQ delivers push over APNs directly (not FCM), so an incoming push is always
        // received and processed by the native AppDelegate (RNZSIQNotifications.processNotificationWithInfo),
        // not by JavaScript. Routing the JS `Notification.process(...)` call to the SDK here would
        // double-process the notification. iOS message handling stays native; JS `process` is Android-only.
        // (`isSDKMessage` / `getPayload` remain functional as payload utilities.)
    }
    
    @objc(refreshLauncher)
    func refreshLauncher() {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.refreshLauncher()
        }
    }
    
    @objc(refreshLauncherPropertiesForAndroid)
    func refreshLauncherPropertiesForAndroid() {}
    
    @objc(registerChatAction:)
    func registerChatAction(_ actionName: String) {
        RNZohoSalesIQMobilisten.mainThread {
            let chatAction = SIQChatAction(name: actionName) { arguments, handler in
                let uuid = UUID().uuidString
                self.actionDictionary[uuid] = handler
                let eventResponse = RNZohoSalesIQMobilisten.getChatActionArguments(arguments: arguments, actionID: uuid, actionName: actionName)
                self.sendRCTEvent(withName:self.CHAT_EVENT_LISTENER, body: RNZohoSalesIQMobilisten.getEventEmitterObject(self.PERFORM_CHATACTION, body: eventResponse))
                self.sendRCTEvent(withName:self.PERFORM_CHATACTION, body: eventResponse)
            }
            ZohoSalesIQ.ChatActions.register(action: chatAction)
        }
    }
    
    @objc(registerPush:isTestDevice:)
    func registerPush(_ deviceToken: String, isTestDevice: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            RNZohoSalesIQMobilisten.enablePush(token: deviceToken, isTestDevice: isTestDevice, isProductionMode: !isTestDevice)
        }
    }
    
    @objc(registerVisitor:callback:)
    func registerVisitor(_ uniqueID: String?, callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.registerVisitor(uniqueID) { success in
                callback([NSNull(), success])
            }
        }
    }

    @objc(sendEvent:objects:)
    func sendEvent(_ eventName: String, values: [Any]) {
        RNZohoSalesIQMobilisten.mainThread {
            if eventName == self.EVENT_OPEN_URL {
                if !self.handleURI {
                    for value in values {
                        if let currentObject = value as? String, let url = URL(string: currentObject) {
                            ZohoSalesIQ.openURL(url)
                            break
                        }
                    }
                }
            } else if eventName == self.EVENT_COMPLETE_CHAT_ACTION {
                var uuid: String?
                var complete: Bool = false
                var message: String?
                
                for (index, value) in values.enumerated() {
                    switch index {
                    case 0:
                        uuid = value as? String
                    case 1:
                        complete = (value as? Bool) ?? false
                    case 2:
                        message = value as? String
                    default:
                        break
                    }
                }
                
                if let uuid = uuid, let handler = self.actionDictionary[uuid] {
                    if let message = message {
                        complete ? handler.success(message: message) : handler.faliure(message: message)
                    } else {
                        handler.success()
                    }
                    self.actionDictionary.removeValue(forKey: uuid)
                }
            } else if eventName == "conversationSecretFieldsResponse" { // No I18N
                if let payload = values.first as? [String: Any],
                   let requestId = payload["requestId"] as? String { // No I18N
                    let fields = payload["fields"] as? [String: Any] ?? [:] // No I18N
                    if let completion = self.pendingSecretFieldsCompletions.removeValue(forKey: requestId) {
                        completion(fields)
                    }
                }
            } else if eventName == "conversationDisplayFieldsResponse" { // No I18N
                if let payload = values.first as? [String: Any],
                   let requestId = payload["requestId"] as? String { // No I18N
                    let fields = payload["fields"] as? [String: Any] ?? [:] // No I18N
                    if let completion = self.pendingDisplayFieldsCompletions.removeValue(forKey: requestId) {
                        completion(fields)
                    }
                }
            } else if eventName == "triggerDisplayFieldsResponse" { // No I18N
                if let payload = values.first as? [String: Any],
                   let requestId = payload["requestId"] as? String { // No I18N
                    let fields = payload["fields"] as? [String: Any] ?? [:] // No I18N
                    if let completion = self.pendingTriggerDisplayFieldsCompletions.removeValue(forKey: requestId) {
                        completion(fields)
                    }
                }
            }
        }
    }

    @objc(setChatActionTimeout:)
    func setChatActionTimeout(_ timeout: NSNumber) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.ChatActions.setTimeout(timeout.doubleValue)
        }
    }
    
    @objc(setChatComponentVisibility:visibility:)
    func setChatComponentVisibility(_ chatComponent: String, visibility: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            let component: ChatComponent?
            switch chatComponent {
            case self.OPERATOR_IMAGE: component = .attenderImageInChat
            case self.RATING: component = .rating
            case self.FEEDBACK: component = .feedback
            case self.SCREENSHOT: component = .screenshotOption
            case self.PRE_CHAT_FORM: component = .preChatForm
            case self.VISITOR_NAME: component = .visitorName
            case self.EMAIL_TRANSCRIPT: component = .emailTranscript
            case self.FILE_SHARE: component = .fileSharing
            case self.MEDIA_CAPTURE: component = .mediaCapture
            case self.TAKE_PHOTO: component = .takePhoto
            case self.RECORD_VIDEO: component = .recordVideo
            case self.MEDIA_LIBRARY: component = .photoLibrary
            case self.END: component = .end
            case self.END_WHEN_IN_QUEUE: component = .endWhenInQueue
            case self.END_WHEN_BOT_CONNECTED: component = .endWhenBotConnected
            case self.END_WHEN_OPERATOR_CONNECTED: component = .endWhenOperatorConnected
            case self.REOPEN: component = .reopen
            case self.CALL: component = .callIcon
            case self.FILE_SHARING_WHEN_BOT_CONNECTED: component = .attachmentIconWhenBotConnected
            case self.VOICE_NOTE_WHEN_BOT_CONNECTED: component = .voiceNoteIconWhenBotConnected
            default: component = nil
            }
            
            if let validComponent = component {
                ZohoSalesIQ.Chat.setVisibility(validComponent, visible: visibility)
            } else {
                print("Invalid component type: \(chatComponent)")
            }
        }
    }

    @objc(setChatWaitingTime:)
    func setChatWaitingTime(_ seconds: Double) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.setWaitingTime(upTo: Int(seconds))
        }
    }
    
    @objc(setConversationVisibility:)
    func setConversationVisibility(_ visible: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Conversation.setVisibility(visible)
        }
    }

    @objc(setConversationListTitle:)
    func setConversationListTitle(_ title: String) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Conversation.setTitle(title)
        }
    }

    @objc(setCustomFont:)
    func setCustomFont(_ map: [String: Any]) {}

    @objc(setDepartment:)
    func setDepartment(_ department: String) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.setDepartment(department)
        }
    }

    @objc(setDepartments:)
    func setDepartments(_ department: [String]) {}

    @objc(setKnowledgeBaseRecentlyViewedCount:)
    func setKnowledgeBaseRecentlyViewedCount(_ limit: Double) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.KnowledgeBase.setRecentShowLimit(Int(limit))
        }
    }
    
    @objc(setKnowledgeBaseVisibility:shouldShow:)
    func setKnowledgeBaseVisibility(_ type: String, enable: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            if let resourceType = self.getResourceType(type) {
                ZohoSalesIQ.KnowledgeBase.setVisibility(resourceType, enable: enable)
            }
        }
    }
    
    @objc(setLanguage:)
    func setLanguage(_ languageCode: String) {
        RNZohoSalesIQMobilisten.mainThread {
            let languageMap: [String: Language] = [
                "en": .english, "fr": .french, "de": .german, "es": .spanish, "nl": .dutch,
                "no": .norwegian, "tr": .turkish, "ru": .russian, "it": .italian, "pt": .portuguese,
                "ko": .korean, "ja": .japanese, "da": .danish, "pl": .polish, "ar": .arabic,
                "hu": .hungarian, "zh": .chinese, "he": .hebrew, "ga": .irish, "ro": .romanian,
                "th": .thai, "sv": .swedish, "el": .greek, "cs": .czech, "sk": .slovak,
                "sl": .slovenian, "hr": .croatian, "br": .bulgarian, "vi": .vietnamese,
                "fil": .filipino, "fi": .finnish, "zh_TW": .chineseTraditional, "in": .indonesian,
                "ka": .georgian, "hy": .armenian, "fa": .persian, "ta": .tamil, "kn": .kannada,
                "bn": .bengali, "hi": .hindi, "gu": .gujarati, "mr": .marathi, "te": .telugu,
                "pa": .punjabi, "or": .oriya, "ml": .malayalam
            ]
            ZohoSalesIQ.Chat.setLanguage(languageMap[languageCode] ?? .english)
        }
    }
    
    @objc(setLauncherPropertiesForAndroid:)
    func setLauncherPropertiesForAndroid(_ launcherPropertiesMap: [String: Any]) {}

    @objc(setLoggerEnabled:)
    func setLoggerEnabled(_ enable: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Logger.setEnabled(enable)
        }
    }
    
    @objc(setLoggerPathForiOS:)
    func setLoggerPathForiOS(_ url: URL) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Logger.setPath(url)
        }
    }
    
    @objc(setMinimumPressDuration:)
    func setMinimumPressDuration(_ duration: Double) {
        RNZohoSalesIQMobilisten.mainThread {
            guard duration >= 0 else { return }
            let seconds = duration / 1000.0
            ZohoSalesIQ.Launcher.minimumPressDuration(seconds)
        }
    }
    
    @objc(setNotificationActionSource:)
    func setNotificationActionSource(_ action: String) {
        RNZohoSalesIQMobilisten.mainThread {
            let actionSource: ZohoSalesIQ.ActionSource = (action == self.ACTION_SOURCE_APP) ? .app : .sdk
            ZohoSalesIQ.Notification.setAction(with: actionSource)
        }
    }

    @objc(setOperatorEmail:)
    func setOperatorEmail(_ email: String) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.setAgentEmail(email)
        }
    }
    
    @objc(setPageTitle:)
    func setPageTitle(_ pageTitle: String) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Tracking.setPageTitle(pageTitle)
        }
    }

    @objc(setQuestion:)
    func setQuestion(_ question: String) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Visitor.setQuestion(question)
        }
    }
    

    
    @objc(setThemeColor:)
    func setThemeColor(_ colors: [String: Any]) {
        RNZohoSalesIQMobilisten.mainThread {
            let theme = SIQTheme(colors: colors)
            ZohoSalesIQ.Theme.setTheme(theme: theme)
        }
    }
    
    @objc(setThemeColorforiOS:)
    func setThemeColorforiOS(_ colorCode: String) {
        RNZohoSalesIQMobilisten.mainThread {
            let hexString = String(colorCode.dropFirst()) // Remove leading #
            let scanner = Scanner(string: hexString)
            var rgbValue: UInt64 = 0
            scanner.scanHexInt64(&rgbValue)
            
            let themeColor = UIColor(
                red: CGFloat((rgbValue & 0xFF0000) >> 16) / 255.0,
                green: CGFloat((rgbValue & 0xFF00) >> 8) / 255.0,
                blue: CGFloat(rgbValue & 0xFF) / 255.0,
                alpha: 1.0
            )
            let theme = SIQTheme()
            theme.themeColor = themeColor
            ZohoSalesIQ.Theme.setTheme(theme: theme)
        }
    }
    
    @objc(setThemeForAndroid:)
    func setThemeForAndroid(_ name: String) {}
    
    @objc(setVisibilityModeToCustomLauncher:)
    func setVisibilityModeToCustomLauncher(_ mode: String) {
        RNZohoSalesIQMobilisten.mainThread {
            let visibilityMode: VisibilityMode
            switch mode {
            case self.LAUNCHER_VISIBILITY_MODE_ALWAYS:
                visibilityMode = .always
            case self.LAUNCHER_VISIBILITY_MODE_NEVER:
                visibilityMode = .never
            case self.LAUNCHER_VISIBILITY_MODE_WHEN_ACTIVE_CHAT:
                visibilityMode = .whenActiveChat
            default:
                return
            }
            ZohoSalesIQ.Launcher.setVisibilityModeToCustomLauncher(visibilityMode)
        }
    }
    
    @objc(setVisitorAddInfo:value:)
    func setVisitorAddInfo(_ key: String, value: String) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Visitor.addInfo(key, value: value)
        }
    }

    @objc(setVisitorContactNumber:)
    func setVisitorContactNumber(_ number: String) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Visitor.setContactNumber(number)
        }
    }

    @objc(setVisitorEmail:)
    func setVisitorEmail(_ email: String) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Visitor.setEmail(email)
        }
    }

    @objc(setVisitorLocation:)
    func setVisitorLocation(_ location: [String: Any]) {
        RNZohoSalesIQMobilisten.mainThread {
            guard !location.isEmpty else { return }
            let visitorLocation = SIQVisitorLocation()
            let formatter = NumberFormatter()
            formatter.numberStyle = .decimal

            if let latitudeValue = location["latitude"] {
                if let latitude = latitudeValue as? NSNumber {
                    visitorLocation.latitude = latitude
                } else if let latitudeString = latitudeValue as? String, let latitude = formatter.number(from: latitudeString) {
                    visitorLocation.latitude = latitude
                }
            }

            if let longitudeValue = location["longitude"] {
                if let longitude = longitudeValue as? NSNumber {
                    visitorLocation.longitude = longitude
                } else if let longitudeString = longitudeValue as? String, let longitude = formatter.number(from: longitudeString) {
                    visitorLocation.longitude = longitude
                }
            }

            if let zipCode = location["zipCode"] as? String {
                visitorLocation.zipCode = zipCode
            }

            if let city = location["city"] as? String {
                visitorLocation.city = city
            }

            if let state = location["state"] as? String {
                visitorLocation.state = state
            }

            if let country = location["country"] as? String {
                visitorLocation.country = country
            }

            if let countryCode = location["countryCode"] as? String {
                visitorLocation.countryCode = countryCode
            }

            ZohoSalesIQ.Visitor.setLocation(visitorLocation)
        }
    }

    @objc(setVisitorName:)
    func setVisitorName(_ name: String) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Visitor.setName(name)
        }
    }

    @objc(shouldOpenUrl:)
    func shouldOpenUrl(_ shouldOpen: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            self.handleURI = shouldOpen
        }
    }
    
    @objc(showFeedbackAfterSkip:)
    func showFeedbackAfterSkip(_ enable: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.showFeedbackAfterSkip(enable)
        }
    }
    
    @objc(showFeedbackUpToDuration:)
    func showFeedbackUpToDuration(_ limit: Double) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.showFeedback(uptoDuration: limit)
        }
    }
    
    @objc(showLauncher:)
    func showLauncher(_ mode: String) {
        RNZohoSalesIQMobilisten.mainThread {
            let visibilityMode: VisibilityMode
            switch mode {
            case self.LAUNCHER_VISIBILITY_MODE_ALWAYS:
                visibilityMode = .always
            case self.LAUNCHER_VISIBILITY_MODE_NEVER:
                visibilityMode = .never
            case self.LAUNCHER_VISIBILITY_MODE_WHEN_ACTIVE_CHAT:
                visibilityMode = .whenActiveChat
            default:
                return
            }
            ZohoSalesIQ.Launcher.show(visibilityMode)
        }
    }
    
    @objc(showOfflineMessage:)
    func showOfflineMessage(_ visibility: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.showOfflineMessage(visibility)
        }
    }

    @objc(showOperatorImageInLauncher:)
    func showOperatorImageInLauncher(_ show: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.setVisibility(.attenderImageOnLauncher, visible: show)
        }
    }

    @objc(showPayloadChat:)
    func showPayloadChat(_ result: [String: Any]) {
        RNZohoSalesIQMobilisten.mainThread {
            if let type = result["type"] as? String, let payloadData = result["payload"] as? [String: Any] {
                if type == "chat" {
                    let chatObject = SalesIQChatNotificationPayload(dictionary: payloadData)
                    ZohoSalesIQ.Chat.open(with: chatObject)
                } else if type == "endChatDetails" {
                    let endChatObject = SalesIQEndChatNotificationPayload(dictionary: payloadData)
                    ZohoSalesIQ.Chat.open(with: endChatObject)
                }
            }
        }
    }

    @objc(startNewChat:customChatId:departmentName:callback:)
    func startNewChat(_ question: String, chatId: String?, department: String?, callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.start(question: question, chatID: chatId, department: department) { error, chat in
                if let error = error {
                    let errorDictionary = RNZohoSalesIQMobilisten.getSIQErrorObject(siqError: error)
                    callback([errorDictionary, NSNull()])
                } else if let chat = chat {
                    let chatDict = RNZohoSalesIQMobilisten.getChatObject(chat: chat)
                    callback([NSNull(), chatDict])
                } else {
                    // Success with no conversation object (e.g. queued): resolve with null so the
                    // JS promise/callback always settles instead of hanging forever.
                    callback([NSNull(), NSNull()])
                }
            }
        }
    }
    
    // MARK: - setTitle
    @MainActor @objc
    func setChatConversationTitle(_ online: String?, offline: String?) {
        ZohoSalesIQ.Chat.setTitle(online: online, offline: offline)
    }
    
    @MainActor @objc
    func getCommunicationMode(_ resolve: RCTPromiseResolveBlock, rejecter reject: RCTPromiseRejectBlock) {
        let mode = ZohoSalesIQ.getCommunicationMode
        switch mode {
        case .chat:
            resolve("CHAT")
        case .call:
            resolve("CALL")
        case .chatAndCall:
            resolve("CHAT_AND_CALL")
        case .none:
            resolve(nil)
        @unknown default:
            resolve(nil)
        }
    }
    
    @objc(startNewChatWithTrigger:departmentName:callback:)
    func startNewChatWithTrigger(_ chatId: String?, department: String?, callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.startWithTrigger(chatID: chatId, department: department) { error, chat in
                if let error = error {
                    let errorDictionary = RNZohoSalesIQMobilisten.getSIQErrorObject(siqError: error)
                    callback([errorDictionary, NSNull()])
                } else if let chat = chat {
                    let chatDict = RNZohoSalesIQMobilisten.getChatObject(chat: chat)
                    callback([NSNull(), chatDict])
                } else {
                    // Success with no conversation object (e.g. queued): resolve with null so the
                    // JS promise/callback always settles instead of hanging forever.
                    callback([NSNull(), NSNull()])
                }
            }
        }
    }

    // @objc(initNewChatWithTrigger:chatId:departmentName:secretField:callback:)
    func initNewChatWithTrigger(_ customAction: String, chatId: String?, department: String?, secretField: [String: Any]?, callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.startWithTrigger(actionName: customAction, chatID: chatId, department: department, secretFields: secretField) { error, chat in
                if let error = error {
                    let errorDictionary = RNZohoSalesIQMobilisten.getSIQErrorObject(siqError: error)
                    callback([errorDictionary, NSNull()])
                } else if let chat = chat {
                    let chatDict = RNZohoSalesIQMobilisten.getChatObject(chat: chat)
                    callback([NSNull(), chatDict])
                } else {
                    // Success with no conversation object (e.g. queued): resolve with null so the
                    // JS promise/callback always settles instead of hanging forever.
                    callback([NSNull(), NSNull()])
                }
            }
        }
    }
    
    // MARK: - fetchDepartments
    @MainActor @objc
    func fetchDepartments(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        ZohoSalesIQ.Conversation.getDepartments { error, departments in
            if let error = error {
                reject("\(error.code)" ,error.message, nil)
            } else {
                var departmentList: [[String: Any]] = []
                for department in departments {
                    var mode: String? {
                        switch department.mode {
                        case .chatAndCall:
                            return "CHAT_AND_CALL"
                        case .chat:
                            return "CHAT"
                        case .call:
                            return "CALL"
                        case .none:
                            return nil
                        @unknown default:
                            return nil
                        }
                    }
                    
                    let departmentDict: [String: Any] = ["name": department.name, "id": department.id, "communicationMode": mode, "available": department.available]
                    departmentList.append(departmentDict)
                }
                resolve(departmentList)
            }
        }
    }

    @objc(reRegisterPush)
    func reRegisterPush() {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.reregisterPushNotification()
        }
    }

    // MARK: - setAttributes
    @MainActor @objc
    func setAttributes(_ attributes: [String: Any], resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        if let name = attributes["name"] as? String {
            ZohoSalesIQ.Conversation.setName(name)
        }
        
        if let additionalInfo = attributes["additionalInfo"] as? String {
            ZohoSalesIQ.Conversation.setAdditionalInfo(additionalInfo)
        }
        
        if let departments = attributes["departments"] as? [NSDictionary] {
            var departmentsList: [SIQDepartment] = []
            for department in departments {
                let id = department["id"] as? String
                let name = department["name"] as? String
                let modeRaw = department["communicationMode"] as? String

                if (id?.isEmpty == false || name?.isEmpty == false),
                   let communicationMode = getCommunicationMode(modeRaw) {
                    departmentsList.append(SIQDepartment(id: id, name: name, mode: communicationMode))
                }
            }

            if !departmentsList.isEmpty {
                ZohoSalesIQ.Conversation.setDepartment(departmentsList)
            }
        }
        
        if let displayPicture = attributes["displayPicture"] as? String {
            ZohoSalesIQ.Conversation.setDisplayPicture(displayPicture)
        }
    }
    
    func getCommunicationMode(_ mode: String?) -> SIQCommunicationMode? {
        guard let mode = mode else { return nil }
        switch mode {
        case "CHAT_AND_CALL":
            return .chatAndCall
        case "CHAT"
            : return .chat
        case "CALL"
            : return .call
        default: break
        }
        return nil
    }

    @objc(syncThemeWithOsForAndroid:)
    func syncThemeWithOsForAndroid(_ sync: Bool) {}

    @objc(refreshData:resolver:rejecter:)
    func refreshData(_ data: NSDictionary, resolver resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            guard let type = data["type"] as? String else {
                reject("-1200", "Missing refresh data type", nil)
                return
            }
            guard let conversationId = (data["conversationId"] as? String) ?? (data["id"] as? String), !conversationId.isEmpty else {
                reject("-1201", "Missing conversation identifier", nil)
                return
            }
            let refreshType = type.lowercased()

            // Shared response handler for all refresh types
            let handleRefreshResponse: (SIQError?) -> Void = { error in
                if let error = error {
                    reject("\(error.code)", error.message, nil)
                } else {
                    resolve(nil)
                }
            }

            // Map type string to appropriate refresh call
            if refreshType == "displayfields" {
                ZohoSalesIQ.refreshData(.displayFields(conversationId), completion: handleRefreshResponse)
            } else if refreshType == "secretfields" {
                ZohoSalesIQ.refreshData(.secretFields(conversationId), completion: handleRefreshResponse)
            } else {
                reject("-1202", "Unsupported refresh data type", nil)
            }
        }
    }

    @objc(setDataProvider:)
    func setDataProvider(_ config: NSDictionary) {
        RNZohoSalesIQMobilisten.mainThread {
            self.isSecretFieldsEnabled = config["secretFieldsEnabled"] as? Bool ?? false
            self.isDisplayFieldsEnabled = config["customInfoEnabled"] as? Bool ?? false

            if self.isSecretFieldsEnabled || self.isDisplayFieldsEnabled {
                ZohoSalesIQ.Conversation.delegate = self
            } else {
                let secretCompletions = self.pendingSecretFieldsCompletions
                let displayCompletions = self.pendingDisplayFieldsCompletions
                self.pendingSecretFieldsCompletions.removeAll()
                self.pendingDisplayFieldsCompletions.removeAll()
                secretCompletions.values.forEach { $0([:]) }
                displayCompletions.values.forEach { $0([:]) }
                ZohoSalesIQ.Conversation.delegate = nil
            }
        }
    }

    @objc(setTriggerDataProvider:)
    func setTriggerDataProvider(_ config: NSDictionary) {
        RNZohoSalesIQMobilisten.mainThread {
            self.isTriggerDisplayFieldsEnabled = config["displayFieldsEnabled"] as? Bool ?? false

            if self.isTriggerDisplayFieldsEnabled {
                ZohoSalesIQ.Trigger.delegate = self
            } else {
                let completions = self.pendingTriggerDisplayFieldsCompletions
                self.pendingTriggerDisplayFieldsCompletions.removeAll()
                completions.values.forEach { $0([:]) }
                ZohoSalesIQ.Trigger.delegate = nil
            }
        }
    }

    // Handles the visitor's response to a notification: a tap (a nil or default action identifier)
    // opens the chat, and Reply, Accept, and Decline run the matching SDK action. The SDK method runs
    // on the main actor. Resolves when the SDK calls its completion.
    @objc(handlePushNotificationAction:userInfo:responseText:resolver:rejecter:)
    func handlePushNotificationAction(_ actionIdentifier: String?, userInfo: [String: Any], responseText: String?, resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        Task { @MainActor in
            ZohoSalesIQ.handlePushNotificationAction(actionIdentifier: actionIdentifier, userInfo: userInfo, responseText: responseText) {
                resolve(nil)
            }
        }
    }

    @objc(unregisterAllChatActions)
    func unregisterAllChatActions() {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.ChatActions.unregisterAll()
        }
    }
    
    @objc(unregisterChatAction:)
    func unregisterChatAction(_ actionName: String) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.ChatActions.unregisterWithName(name: actionName)
        }
    }
    
    @objc(unregisterVisitor:)
    func unregisterVisitor(callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.unregisterVisitor { success in
                callback([NSNull(), success])
            }
        }
    }

    @objc(updateListener:)
    func updateListener(_ eventName: String) {
        RNZohoSalesIQMobilisten.mainThread {
            if eventName == self.EVENT_NOTIFICATION_CLICKED {
                ZohoSalesIQ.registerNotificationListener(true)
            }
        }
    }
    
    @objc(writeLogForiOS:logLevel:callback:)
    func writeLogForiOS(_ log: String, level: String, callback: @escaping RCTResponseSenderBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            let debugLogLevel: SIQDebugLogLevel
            switch level {
            case self.INFO_LOG: debugLogLevel = .info
            case self.WARNING_LOG: debugLogLevel = .warning
            case self.ERROR_LOG: debugLogLevel = .error
            default: debugLogLevel = .info
            }
            
            ZohoSalesIQ.Logger.write(log, logLevel: debugLogLevel, file: nil, line: nil, function: nil, fileID: nil, filePath: nil, column: nil) { success in
                callback([success])
            }
        }
    }
    
    @objc(registerLocalizationFile:)
    func registerLocalizationFile(_ name: String) {
        ZohoSalesIQ.registerLocalizationFile(with: name)
    }
    
    @objc(updateConfiguration:value:)
    func updateConfiguration(_ key: String, value: Any) {
        if ANDROID_ONLY_CONFIGURATION_KEYS.contains(key) {
            print("MobilistenPlugin - updateConfiguration: \(key) is Android only, skipped on iOS")
            return
        }
        guard let value = value as? [String: Any] else {
            print("Failed update Flag: \(key)")
            return
        }
        RNZohoSalesIQMobilisten.mainThread {
            
            var flag: MobilistenFlag?
            
            switch key {
            case self.NEUTRAL_RATING_DISABLED:
                flag = .neutralRatingDisabled
            case self.TRACK_STORAGE_SPACE:
                flag = .trackStorageSpace
            case self.TRACK_APP_UPDATED_TIME:
                flag = .trackAppUpdatedTime
            case self.TRACK_APP_INSTALLED_TIME:
                flag = .trackAppInstalledTime
            case self.SHOW_END_SESSION_IN_INAPP_NOTIFICATION:
                flag = .showEndSessionInAppNotification
            case self.CHAT_BOT_CAROUSEL_CARD_ORIENTATION:
                flag = .inputCarouselCardOrientation
            case self.CHAT_BOT_CAROUSEL_CARD_IMAGE_VISIBILITY:
                flag = .showInputCarouselCardImage
            case self.CHAT_FALLBACK_DEPARTMENTS_ON_REOPEN_IF_OFFLINE:
                flag = .fallbackDepartmentsOnReopenIfOffline
            case self.HIDE_CREDIT_CARD_MASKING_CONSENT_ALERT:
                flag = .hideCreditCardMaskingConsentAlert
            case self.INCLUDE_VISITOR_INFO_IN_CONVERSATION_INFO:
                flag = .includeVisitorInfoInDisplayFields
            case self.SECRET_FIELDS_PROVIDER_TIMEOUT:
                flag = .getSecretFieldsTimeout
            case self.DISPLAY_FIELDS_PROVIDER_TIMEOUT:
                flag = .getDisplayFieldsTimeout
            case self.DONT_NEED_HOMEPAGE_IN_START_FLOW:
                flag = .dontNeedHomePageInStartFlow
            default:
                flag = nil
            }
            
            if let validFlag = flag {
                var flagValue = value["value"] as Any
                // The provider timeouts are in milliseconds, as on Android, and the iOS flags take seconds.
                if validFlag == .getSecretFieldsTimeout || validFlag == .getDisplayFieldsTimeout, let millis = flagValue as? NSNumber {
                    flagValue = millis.doubleValue / 1000
                }
                ZohoSalesIQ.updateConfigurationFlag(validFlag, value: flagValue)
            } else {
                print("Invalid Flag type: \(key)")
            }
        }
    }

    // Sets a SalesIQTimeoutType timeout. JS passes milliseconds, as on Android, and the iOS flags take
    // seconds.
    @objc(setTimeoutDuration:millis:)
    func setTimeoutDuration(_ type: String, millis: Double) {
        let flag: MobilistenFlag
        switch type {
        case "SECRET_FIELDS":
            flag = .getSecretFieldsTimeout
        case "DISPLAY_FIELDS":
            flag = .getDisplayFieldsTimeout
        default:
            print("MobilistenPlugin - setTimeout: unknown timeout type \(type)")
            return
        }
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.updateConfigurationFlag(flag, value: millis / 1000)
        }
    }

    // MARK: - Homepage APIs

    @objc(setHomepageEnabled:)
    func setHomepageEnabled(_ enabled: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Homepage.setEnabled(enabled)
        }
    }

    @objc(setHomepageWidgetVisibility:visible:)
    func setHomepageWidgetVisibility(_ widget: String, visible: Bool) {
        RNZohoSalesIQMobilisten.mainThread {
            let widgetType: SIQWidget?
            switch widget {
            case "HOMEPAGE_WIDGET_CHAT": widgetType = .chat
            case "HOMEPAGE_WIDGET_CALL": widgetType = .call
            case "HOMEPAGE_WIDGET_ARTICLES": widgetType = .articles
            case "HOMEPAGE_WIDGET_FAQS": widgetType = .faq
            case "HOMEPAGE_WIDGET_PREVIOUS_CONVERSATION": widgetType = .previousConversation
            case "HOMEPAGE_WIDGET_IMAGE_CARD": widgetType = .imageCard
            case "HOMEPAGE_WIDGET_VIDEO_CARD": widgetType = .videoCard
            default: widgetType = nil
            }
            if let validWidget = widgetType {
                ZohoSalesIQ.Homepage.setVisibility(validWidget, visible: visible)
            } else {
                print("Invalid homepage widget type: \(widget)")
            }
        }
    }

    // MARK: - presentSDK

    @objc(presentSDK:showHomepage:resolver:rejecter:)
    func presentSDK(_ screenMap: [String: Any], showHomepage: Bool, resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            guard let screenType = screenMap["screenType"] as? String else {
                // No screen provided: open the SDK the way a launcher tap does, as Android's
                // present(null) does. Android ignores showHomepage here, so iOS uses the SDK default.
                ZohoSalesIQ.present(nil, showHomepage: true) { error, success in
                    if let error = error {
                        reject("\(error.code)", error.message, nil)
                    } else {
                        resolve(success)
                    }
                }
                return
            }

            let screen: ZSIQScreen?

            switch screenType {
            case "conversation":
                let id = screenMap["id"] as? String
                let listMap = screenMap["list"] as? [String: Any]
                let sessionBehaviorMap = screenMap["sessionBehavior"] as? [String: Any]
                let sessionTypeStr = screenMap["sessionType"] as? String

                let list = parseSIQConversationList(listMap)
                let sessionBehavior = parseSIQSessionBehavior(sessionBehaviorMap)
                let sessionType = parseSIQSessionType(sessionTypeStr) ?? .chat

                if let id = id {
                    // Init 1: Open existing conversation by ID
                    screen = ZSIQConversation(id: id, sessionType: sessionType, list: list)
                } else {
                    // Init 2: Start or resume a conversation
                    screen = ZSIQConversation(list: list, sessionBehavior: sessionBehavior)
                }

            case "knowledgeBase":
                let id = screenMap["id"] as? String
                switch screenMap["resourceType"] as? String {
                case "both":
                    // The iOS SDK opens one resource type at a time, so the combined Articles and FAQs
                    // screen is Android only for now. The iOS SDK team is adding it: map "both" to the
                    // native screen when it ships.
                    reject("-1006", "The combined Knowledge Base screen (both) is not available on iOS yet. Open articles or faqs instead.", nil)
                    return
                case "faqs":
                    screen = ZSIQKnowledgeBase(type: .faqs, id: id)
                default:
                    // Any other value opens articles, as on Android.
                    screen = ZSIQKnowledgeBase(type: .articles, id: id)
                }

            default:
                reject("-1", "Unknown screenType: \(screenType)", nil)
                return
            }

            guard let validScreen = screen else {
                reject("-1", "Invalid screen: \(screenType)", nil)
                return
            }

            ZohoSalesIQ.present(validScreen, showHomepage: showHomepage) { error, success in
                if let error = error {
                    reject("\(error.code)", error.message, nil)
                } else {
                    resolve(success)
                }
            }
        }
    }

    // MARK: - Visitor.updateProfile

    @objc(updateProfile:resolver:rejecter:)
    func updateProfile(_ profileMap: [String: Any], resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Visitor.updateProfile(parseVisitorProfile(from: profileMap))
            resolve(nil)
        }
    }

    // MARK: - HelpCenter.ask

    @objc(helpCenterAsk:resolver:rejecter:)
    func helpCenterAsk(_ question: String?, resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        Task { @MainActor in
            ZohoSalesIQ.HelpCenter.ask(question) { error, success in
                if let error = error {
                    reject("\(error.code)", error.message, nil)
                } else {
                    resolve(success)
                }
            }
        }
    }

    // MARK: - New APIs (stubs for iOS - to be implemented by iOS developer)


    @objc(disablePush:rejecter:)
    func disablePush(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        // No-op on iOS: the native SDK exposes no push-disable API.
        resolve(nil)
    }

    // MARK: - setUriScheme

    @objc(setUriScheme:)
    func setUriScheme(_ scheme: [String: Any]) {
        // Android only: models an Android intent-filter <data> element.
        // There is no equivalent API in the iOS native SDK.
    }


    // MARK: - Chat offline messages

    @objc(setChatOfflineMessage:)
    func setChatOfflineMessage(_ message: String?) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.setOfflineMessage(message)
        }
    }

    // MARK: - Notification.getBadgeCount

    @objc(getBadgeCount:rejecter:)
    func getBadgeCount(_ resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            // iOS does not expose a distinct badge-count API;
            // the unread message count is the badge-count equivalent.
            resolve(ZohoSalesIQ.Chat.getUnreadMessageCount())
        }
    }

    // MARK: - KnowledgeBase (extended variants)

    @objc(getKnowledgeBaseSingleResourceWithLanguageFallback:id:shouldFallbackToDefaultLanguage:resolver:rejecter:)
    func getKnowledgeBaseSingleResourceWithLanguageFallback(_ type: String, articleID: String, shouldFallbackToDefaultLanguage: Bool, resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        // Note: The iOS native SDK does not expose a language-fallback parameter;
        // shouldFallbackToDefaultLanguage is Android-only and is ignored here.
        RNZohoSalesIQMobilisten.mainThread {
            guard let resourceType = self.getResourceType(type) else {
                reject("-100", "Invalid resource type", nil)
                return
            }
            ZohoSalesIQ.KnowledgeBase.getSingleResource(resourceType, id: articleID) { success, error, resource in
                if let error = error {
                    reject("\(error.code)", error.message, nil)
                } else if let resource = resource {
                    resolve(RNZohoSalesIQMobilisten.getResourceObject(resource: resource, type: resourceType))
                } else {
                    resolve(NSNull())
                }
            }
        }
    }

    @objc(getKnowledgeBaseResourcesWithChildCategories:departmentID:parentCategoryID:page:limit:searchKey:includeChildCategoryResources:resolver:rejecter:)
    func getKnowledgeBaseResourcesWithChildCategories(_ type: String, departmentId: String?, parentCategoryId: String?, page: Double, limit: Double, searchKey: String?, includeChildCategoryResources: Bool, resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        // Note: The iOS native SDK does not expose includeChildCategoryResources;
        // the flag is Android-only and is ignored here.
        RNZohoSalesIQMobilisten.mainThread {
            guard let resourceType = self.getResourceType(type) else {
                reject("-100", "Invalid resource type", nil)
                return
            }
            ZohoSalesIQ.KnowledgeBase.getResources(resourceType, departmentId: departmentId, parentCategoryId: parentCategoryId, searchKey: searchKey, page: Int(page), limit: Int(limit)) { success, error, resources, moreDataAvailable in
                if let error = error {
                    reject("\(error.code)", error.message, nil)
                } else {
                    let resourceArray = RNZohoSalesIQMobilisten.getResourceList(resources: resources ?? [], type: resourceType)
                    resolve(["resources": resourceArray, "moreDataAvailable": moreDataAvailable])
                }
            }
        }
    }

    // @objc(isLiveChatAvailable:)
    // func isLiveChatAvailable(_ callback: @escaping RCTResponseSenderBlock) {
    //     // TODO: Implement - ZohoSalesIQ.isLiveChatAvailable()
    //     callback([false])
    // }

    // @objc(isBrandOnline:)
    // func isBrandOnline(_ callback: @escaping RCTResponseSenderBlock) {
    //     // TODO: Implement - ZohoSalesIQ.isBrandOnline()
    //     callback([false])
    // }


    @objc(setThemeSource:)
    func setThemeSource(_ source: String) {
        // TODO: Implement - ZohoSalesIQ.setThemeSource()
    }

    // @objc(getChatDepartments:)
    // func getChatDepartments(_ callback: @escaping RCTResponseSenderBlock) {
    //     // TODO: Implement - ZohoSalesIQ.Chat.getDepts()
    //     callback([[]])
    // }

    @objc(visitorPerformCustomAction:resolver:rejecter:)
    func visitorPerformCustomAction(_ actionName: String, resolve: @escaping RCTPromiseResolveBlock, rejecter reject: @escaping RCTPromiseRejectBlock) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Visitor.performCustomAction(actionName, shouldOpenChatWindow: false)
            resolve(nil)
        }
    }

    @objc(setSessionId:)
    func setSessionId(_ id: String) {
        RNZohoSalesIQMobilisten.mainThread {
            ZohoSalesIQ.Chat.setUserSessionID(id)
        }
    }
}

