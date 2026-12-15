import RNZohoSalesIQ from '../../commons/utils';
import type { ZSIQChatActionsTypes } from './types/ChatActions';

/**
 * Provides the `ChatActions` APIs for custom chat actions. They work like the native `ZohoSalesIQ.ChatActions` API,
 * but they register each action by its name only.
 */
export const ZSIQChatActions = {
  ChatActions: {
    register: function (actionName: string) {
      RNZohoSalesIQ.registerChatAction(actionName);
    },
    unregister: function (actionName: string) {
      RNZohoSalesIQ.unregisterChatAction(actionName);
    },
    unregisterAll: function () {
      RNZohoSalesIQ.unregisterAllChatActions();
    },
    setTimeout: function (timeoutInSec: number) {
      RNZohoSalesIQ.setChatActionTimeout(timeoutInSec);
    },
  },
} as ZSIQChatActionsTypes;
