import {Platform} from 'react-native';

import {isNativePush} from '../config/push';
import {pushEvent} from '../state/events';
import {showToast} from '../components/ui/Toast';

/**
 * Push wiring for the Swift Package Manager sample app.
 *
 * This file has the same exports as `example/react-native/scripts/push.ts`. This sample has no Firebase,
 * so the JavaScript flow is a no-op. On iOS the `AppDelegate` receives the token and the payloads and
 * hands them to the SDK. On Android no push service is set up; see config/push.ts.
 */

/** Tag for all push logs. Search the Metro console for it to trace the flow. */
const LOG = '[SIQ-Push][JS]';

/** The device push token as JavaScript sees it. Always `null` here: the native layer owns the token. */
export async function getJsPushToken(): Promise<string | null> {
  return null;
}

/** Wires the JavaScript push flow. A no-op here; returns an empty cleanup function. */
export function setupJsPush(): () => void {
  return () => {};
}

/**
 * Call once after init. On iOS it shows, once, that the AppDelegate handles push: it receives and
 * registers the token with the SDK, so JavaScript never sees its value. On Android it only logs that
 * this sample has no push service.
 */
export function announceNativePush(): void {
  if (!isNativePush) {
    return;
  }
  if (Platform.OS !== 'ios') {
    console.log(`${LOG} this sample has no push service on Android. See config/push.ts.`);
    return;
  }
  console.log(
    `${LOG} native mode — token is received & registered by the AppDelegate. ` +
      'Check the native logs ([SIQ-Push] in Xcode) for the token & payloads.',
  );
  showToast('Native push active → token registered by the SDK (AppDelegate)', 'success');
  pushEvent('NATIVE_PUSH_ACTIVE', {source: 'native'}, 'notification');
}
