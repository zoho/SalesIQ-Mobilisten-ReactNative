import type { ZSIQNotificationPayloadResult } from './Notification';

/**
 * The notification events that `ZohoSalesIQ.Notification.addListener()` callbacks receive.
 */
export enum NotificationListenerEvent {
  /**
   * Called when the visitor taps a notification.
   */
  NOTIFICATION_CLICKED = 'EVENT_NOTIFICATION_CLICKED',
}

/**
 * The data that `ZohoSalesIQ.Notification.addListener()` receives. It holds the notification `event`.
 * Its `body` holds the parsed payload of the notification that the visitor tapped.
 */
export type NotificationListener = {
  /** The notification event that occurred. */
  event: NotificationListenerEvent.NOTIFICATION_CLICKED;
  /** The parsed payload of the notification that the visitor tapped. */
  body: ZSIQNotificationPayloadResult;
};
