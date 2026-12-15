export enum ListenerEvent {
  /**
   * Called when the state of the call changes.
   */
  STATE_CHANGED = 'EVENT_STATE_CHANGED',
  /**
   * Called when the queue position of the call changes.
   */
  QUEUE_POSITION_CHANGED = 'EVENT_QUEUE_POSITION_CHANGED',
  /**
   * Called when an error occurs with a call. The data has the
   * `{ code, message }` shape. For details, see `CallbackError`.
   */
  ERROR = 'EVENT_ERROR',
}

/**
 * The data that a call event listener receives. It names the
 * {@link ListenerEvent} that was triggered and holds the data of the event.
 */
export type Listeners = {
  /** The type of call event that occurred. */
  event:
    | ListenerEvent.STATE_CHANGED
    | ListenerEvent.QUEUE_POSITION_CHANGED
    | ListenerEvent.ERROR;
  /** The data of the event, if there is any. */
  body?: any;
};
