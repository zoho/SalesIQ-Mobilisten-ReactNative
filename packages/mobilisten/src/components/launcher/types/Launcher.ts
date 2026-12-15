import { EmitterSubscription } from 'react-native';
import {
  type LauncherProps,
  type ZSIQListenerEventsType,
} from '../../../types/Listener';
import type { LauncherEvent, LauncherListeners } from './Listener';
/** Controls when the SalesIQ launcher button appears. */
export enum ZSIQLauncherModes {
  /** Always shows the launcher. */
  ALWAYS = 'LAUNCHER_VISIBILITY_MODE_ALWAYS',
  /** Never shows the launcher. */
  NEVER = 'LAUNCHER_VISIBILITY_MODE_NEVER',
  /** Shows the launcher only while there is an active chat. */
  WHEN_ACTIVE_CHAT = 'LAUNCHER_VISIBILITY_MODE_WHEN_ACTIVE_CHAT',
}

export interface ZSIQLauncherTypes {
  /** Provides the APIs that control the SalesIQ launcher button, which are its visibility mode and its drag behavior. */
  Launcher: {
    /** The {@link ZSIQLauncherModes} enum, which lists the visibility modes of the launcher. */
    VisibilityMode: typeof ZSIQLauncherModes;
    /**
     * Shows or hides the launcher of the SDK, based on the {@link ZSIQLauncherTypes.Launcher visibility} mode that you choose.
     *
     * @param mode - The visibility mode of the launcher. For the modes, see {@link ZSIQLauncherModes}.
     * @returns
     */
    show: (mode: ZSIQLauncherModes) => void;

    /**
     * Sets the visibility mode of your custom launcher. The SDK then sends the {@link ZSIQListenerEventsType.EVENT_HANDLE_CUSTOM_LAUNCHER_VISIBILITY EVENT_HANDLE_CUSTOM_LAUNCHER_VISIBILITY} event, so that you can show your launcher when needed.
     * @param mode - The visibility mode that decides when the SDK sends the custom launcher event. For the modes, see {@link ZSIQLauncherModes}.
     * @returns
     */
    setVisibilityModeToCustomLauncher: (mode: ZSIQLauncherModes) => void;

    /**
     * Lets the visitor close the launcher of the SDK by dragging it onto the close button.
     *
     * @param enabled - `true` to let the visitor close the launcher by dragging it to the close button, or `false` to turn this off.
     * @returns
     */
    enableDragToDismiss: (enabled: boolean) => void;

    /**
     * Sets how long, in seconds, the visitor must press the launcher before they can drag it.
     * @param duration - The minimum press time, in seconds, before the SDK recognizes a drag.
     * @returns
     */
    setMinimumPressDuration: (duration: number) => void;

    /**
     * Shows or hides the photo of the operator on the launcher during an active chat.
     * @param show - `true` to show the operator image on the launcher, or `false` to hide it.
     */
    showOperatorImage: (show: boolean) => void;

    /**
     * Adds a listener that is called each time a launcher event is triggered.
     * @param callback - Called with the launcher event data each time a launcher event is triggered.
     * @returns
     */
    addListener: (
      callback: (callbackData: LauncherListeners) => void
    ) => EmitterSubscription;

    /** The {@link LauncherEvent} enum, which lists the launcher events that {@link addListener} receives. */
    Event: typeof LauncherEvent;
  } & {
    [key in keyof typeof LauncherProps]: (typeof LauncherProps)[key];
  };
}

export type _ZSIQListenerEventsType = ZSIQListenerEventsType;
