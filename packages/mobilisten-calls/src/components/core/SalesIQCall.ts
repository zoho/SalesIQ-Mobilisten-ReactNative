/**
 * Identifies a part of the call UI that you can show or hide with the
 * `setVisibility` API of the Calls module.
 */
export enum CallComponent {
  /** The profile image of the operator on the call screen. */
  OPERATOR_IMAGE = 'OPERATOR_IMAGE',
  /** The name of the operator on the call screen. */
  OPERATOR_NAME = 'OPERATOR_NAME',
  /** The pre-chat form, which appears before a call connects. */
  PRE_CHAT_FORM = 'PRE_CHAT_FORM',
  /** The position of the visitor while they wait in the call queue. */
  QUEUE_POSITION = 'QUEUE_POSITION',
}

/**
 * The current stage of a call.
 */
export enum SalesIQCallStatus {
  /** No call is in progress. */
  NONE = 'NONE',
  /** The SDK is placing an outgoing call. */
  CALLING = 'CALLING',
  /** The call is ringing and waiting for an answer. */
  RINGING = 'RINGING',
  /** The call is connecting. */
  CONNECTING = 'CONNECTING',
  /** The call is connected, and both sides are on the line. */
  CONNECTED = 'CONNECTED',
  /** The call is on hold. This works only on Android, because the iOS SDK does not report this status. */
  ON_HOLD = 'ON_HOLD',
  /** The connection dropped, and the call is trying to reconnect. */
  RECONNECTING = 'RECONNECTING',
  /** The call has ended. */
  ENDED = 'ENDED',
  /** The call was not answered. */
  MISSED = 'MISSED',
  /** The call was canceled before anyone answered it. */
  CANCELLED = 'CANCELLED',
  /** The other side declined the call. */
  DECLINED = 'DECLINED',
  /** The call could not connect. */
  FAILED = 'FAILED',
  /** The visitor is waiting in the queue for an operator to attend the call. */
  QUEUE = 'QUEUE',
  /** The status is not known, or the SDK does not recognize it. */
  INVALID = 'INVALID',
}

/**
 * Returns whether the given call status belongs to a call in progress. A call is in progress
 * when it is calling, connecting, ringing, connected, on hold, reconnecting, or in the queue.
 *
 * @param status - The call status to check.
 * @returns `true` if the status belongs to an active call, or `false` otherwise.
 */
export function isCallActive(status?: SalesIQCallStatus): boolean {
  const activeStatuses = new Set<SalesIQCallStatus>([
    SalesIQCallStatus.CALLING,
    SalesIQCallStatus.RINGING,
    SalesIQCallStatus.CONNECTING,
    SalesIQCallStatus.CONNECTED,
    SalesIQCallStatus.ON_HOLD,
    SalesIQCallStatus.RECONNECTING,
    SalesIQCallStatus.QUEUE,
  ]);

  return status ? activeStatuses.has(status) : false;
}

/**
 * Converts a raw status string into a {@link SalesIQCallStatus}. The match ignores
 * uppercase and lowercase. The deprecated native value `call_failed` becomes
 * {@link SalesIQCallStatus.FAILED}. Any value that is not recognized returns
 * {@link SalesIQCallStatus.INVALID}.
 *
 * @param status - The raw status string to convert.
 * @returns The matching call status, or {@link SalesIQCallStatus.INVALID} if none matches.
 */
export function salesIQCallStatusFromString(status: string): SalesIQCallStatus {
  const normalizedStatus = status.toLowerCase();
  // The Android native SDK deprecates CALL_FAILED in favour of FAILED.
  if (normalizedStatus === 'call_failed') {
    return SalesIQCallStatus.FAILED;
  }
  const match = Object.values(SalesIQCallStatus).find(
    (s) => s.toLowerCase() === normalizedStatus
  );
  return (match as SalesIQCallStatus) ?? SalesIQCallStatus.INVALID;
}

/**
 * Represents the current state of a call. It holds the {@link SalesIQCallStatus}
 * and whether the call is incoming.
 */
export class SalesIQCallState {
  /** The current status of the call. */
  readonly status: SalesIQCallStatus;
  /**
   * Whether the call is incoming (`true`) or outgoing (`false`). It is `null` when
   * the direction is not known.
   */
  readonly isIncomingCall: boolean | null;

  constructor(params: {
    status: SalesIQCallStatus;
    isIncomingCall?: boolean | null;
  }) {
    this.status = params.status;
    this.isIncomingCall = params.isIncomingCall ?? null;
  }

  /**
   * Builds a {@link SalesIQCallState} from a raw map, for example the data of a native event.
   * When `map` is `null` or `undefined`, it returns a state with {@link SalesIQCallStatus.INVALID}
   * and no direction.
   *
   * @param map - The raw state map, which is usually `{ status, isIncomingCall }`.
   * @returns The call state.
   */
  static fromMap(
    map: Record<string, any> | null | undefined
  ): SalesIQCallState {
    if (map == null) {
      return new SalesIQCallState({
        status: SalesIQCallStatus.INVALID,
        isIncomingCall: null,
      });
    }
    return new SalesIQCallState({
      status: salesIQCallStatusFromString(map['status']),
      isIncomingCall: map['isIncomingCall'] ?? null,
    });
  }
}
