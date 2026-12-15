// import type { ListenerEvent, Listeners, } from './Listener';

/**
 * Represents an error that a callback returns.
 */
export type CallbackError = {
  /** The error code, if there is one. */
  code?: string | number;
  /** The error message that describes the problem. */
  message?: string;
};

/**
 * The public APIs of the core wrapper. It is empty for now, and it is kept for future
 * APIs of the core module.
 */
export interface ZSIQCoreWrapperTypes {}
