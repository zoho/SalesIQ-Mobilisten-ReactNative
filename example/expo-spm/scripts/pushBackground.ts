import {Platform} from 'react-native';
import * as Notifications from 'expo-notifications';
import * as TaskManager from 'expo-task-manager';

import {isJsPush} from '../config/push';
import {forwardToSalesIQ, stringEntries} from './push';

/**
 * Android background delivery for the 'js' push mode. Imported from index.ts so the task is defined before
 * the app renders, as expo-task-manager requires.
 *
 * SalesIQ sends data-only FCM messages, so expo-notifications does not show anything itself. It runs this
 * task for every incoming message (foreground, background and killed), and the task hands SalesIQ payloads
 * to `Notification.process`, which builds the notification and later handles its tap.
 */
const LOG = '[SIQ-Push][JS]';

export const SALESIQ_BACKGROUND_TASK = 'SALESIQ_PUSH_BACKGROUND_TASK';

if (isJsPush && Platform.OS === 'android') {
  TaskManager.defineTask<Notifications.NotificationTaskPayload>(
    SALESIQ_BACKGROUND_TASK,
    async ({data, error}) => {
      if (error) {
        console.log(`${LOG} background task error:`, error);
        return;
      }
      // A notification response (tap) also reaches this task; only messages are forwarded.
      if (!data || 'actionIdentifier' in data) {
        return;
      }
      const payload = stringEntries((data as {data?: unknown}).data);
      if (!payload) {
        return;
      }
      try {
        await forwardToSalesIQ(payload, 'Background task');
      } catch (taskError) {
        console.log(`${LOG} background task failed:`, taskError);
      }
    },
  );

  Notifications.registerTaskAsync(SALESIQ_BACKGROUND_TASK).catch(error =>
    console.log(`${LOG} registerTaskAsync failed:`, error),
  );
}
