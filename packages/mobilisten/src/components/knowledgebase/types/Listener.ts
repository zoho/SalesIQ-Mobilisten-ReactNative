import type { Resource } from './Resource';
import type { ResourceType } from './KnowledgeBase';

/**
 * The Knowledge Base events that `ZohoSalesIQ.KnowledgeBase.addListener()` callbacks receive.
 */
export enum KnowledgeBaseListenerEvent {
  /**
   * Called when the visitor opens a resource.
   */
  RESOURCE_OPENED = 'EVENT_RESOURCE_OPENED',

  /**
   * Called when the visitor closes a resource.
   */
  RESOURCE_CLOSED = 'EVENT_RESOURCE_CLOSED',

  /**
   * Called when the visitor likes a resource.
   */
  RESOURCE_LIKED = 'EVENT_RESOURCE_LIKED',

  /**
   * Called when the visitor dislikes a resource.
   */
  RESOURCE_DISLIKED = 'EVENT_RESOURCE_DISLIKED',
}

/**
 * The data that `ZohoSalesIQ.KnowledgeBase.addListener()` receives. It holds the resource `event`.
 * Its `body` holds the resource type and the {@link Resource} that the event is about.
 */
export type knowledgeBaseListeners = {
  /** The Knowledge Base event that occurred. */
  event: (typeof KnowledgeBaseListenerEvent)[keyof typeof KnowledgeBaseListenerEvent];
  /** The data of the event, which describes the resource. */
  body: {
    /** The type of the resource. */
    type?: ResourceType;
    /** The resource that the event is about. */
    resource?: Resource;
  };
};
