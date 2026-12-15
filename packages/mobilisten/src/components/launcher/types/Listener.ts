/**
 * The launcher events that `ZohoSalesIQ.Launcher.addListener()` callbacks receive.
 */
export enum LauncherEvent {
  /**
   * Called when your custom launcher needs to be shown or hidden, based on the boolean value of the event.
   */
  HANDLE_CUSTOM_LAUNCHER_VISIBILITY = 'EVENT_HANDLE_CUSTOM_LAUNCHER_VISIBILITY',
}

/**
 * The data that `ZohoSalesIQ.Launcher.addListener()` receives. It holds the launcher `event` and its `body`.
 * For `HANDLE_CUSTOM_LAUNCHER_VISIBILITY`, the `body` tells whether to show the custom launcher.
 */
export type LauncherListeners = {
  /** The launcher event that was triggered. */
  event: LauncherEvent.HANDLE_CUSTOM_LAUNCHER_VISIBILITY;
  /** The data of the event, which tells whether to show the custom launcher. */
  body: {
    /** Whether to show the custom launcher (`true`) or hide it (`false`). */
    visible: boolean;
  };
};
