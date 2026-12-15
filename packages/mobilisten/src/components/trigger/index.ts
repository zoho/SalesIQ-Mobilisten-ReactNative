import RNZohoSalesIQ from '../../commons/utils';
import { SalesIQTriggerSourceType } from './types/Trigger';
import type {
  ZSIQTriggerTypes,
  SalesIQTrigger,
  SalesIQTriggerDataProvider,
  SalesIQTriggerSource,
} from './types/Trigger';
import { NativeEventEmitter } from 'react-native';

// Store the trigger data provider globally
let triggerDataProvider: SalesIQTriggerDataProvider | null = null;

// Create event emitter for trigger events
let triggerEventEmitter: NativeEventEmitter | null = null;

// The same event names as the Cordova wrapper. Native fires the REQUEST event with
// { requestId, trigger }, and JS replies with the RESPONSE event and { requestId, fields }.
const TriggerBridgeEvents = {
  DISPLAY_FIELDS_REQUEST: 'triggerDisplayFieldsRequest',
  DISPLAY_FIELDS_RESPONSE: 'triggerDisplayFieldsResponse',
} as const;

// Builds the public SalesIQTrigger from the flat payload that native sends,
// { source, pageTitle, actionName, customChatId }. Only the source that has details carries them,
// as in the native sealed type. Returns null for a source that this version does not know.
const toSalesIQTrigger = (payload: any): SalesIQTrigger | null => {
  let source: SalesIQTriggerSource;
  switch (payload?.source) {
    case SalesIQTriggerSourceType.LANDED_ON_APP:
      source = { type: SalesIQTriggerSourceType.LANDED_ON_APP };
      break;
    case SalesIQTriggerSourceType.ACCESSED_PAGE:
      source = {
        type: SalesIQTriggerSourceType.ACCESSED_PAGE,
        ...(typeof payload.pageTitle === 'string' ? { pageTitle: payload.pageTitle } : {}),
      };
      break;
    case SalesIQTriggerSourceType.CLICKED_ON_CHAT_WIDGET:
      source = { type: SalesIQTriggerSourceType.CLICKED_ON_CHAT_WIDGET };
      break;
    case SalesIQTriggerSourceType.PERFORMED_CUSTOM_ACTION:
      source = {
        type: SalesIQTriggerSourceType.PERFORMED_CUSTOM_ACTION,
        actionName: typeof payload.actionName === 'string' ? payload.actionName : '',
      };
      break;
    default:
      return null;
  }
  return {
    source,
    ...(typeof payload.customChatId === 'string' ? { customChatId: payload.customChatId } : {}),
  };
};

// Set up the event listener for trigger delegate calls from native
const setupTriggerEventListeners = () => {
  if (triggerEventEmitter) {
    return; // Already set up
  }

  try {
    triggerEventEmitter = new NativeEventEmitter(RNZohoSalesIQ);

    // Listen for display fields request from native
    triggerEventEmitter.addListener(
      TriggerBridgeEvents.DISPLAY_FIELDS_REQUEST,
      async (event) => {
        if (!triggerDataProvider) {
          return;
        }

        const requestId = event?.requestId;
        if (!requestId) {
          return;
        }

        try {
          // Call getDisplayFields if it is provided and the source is known. Otherwise, reply with
          // an empty object.
          const trigger = toSalesIQTrigger(event.trigger);
          const fields =
            triggerDataProvider.getDisplayFields && trigger
              ? await triggerDataProvider.getDisplayFields(trigger)
              : {};
          // Send results back to native via sendEvent
          RNZohoSalesIQ.sendEvent(TriggerBridgeEvents.DISPLAY_FIELDS_RESPONSE, [
            { requestId, fields: fields ?? {} },
          ]);
        } catch (error) {
          console.error(
            `Error in ${TriggerBridgeEvents.DISPLAY_FIELDS_REQUEST}:`,
            error
          );
          RNZohoSalesIQ.sendEvent(TriggerBridgeEvents.DISPLAY_FIELDS_RESPONSE, [
            { requestId, fields: {} },
          ]);
        }
      }
    );
  } catch (error) {
    console.warn('Could not set up trigger event listeners:', error);
  }
};

export const ZSIQTrigger = {
  Trigger: {
    setDataProvider: function (dataProvider: SalesIQTriggerDataProvider | null) {
      triggerDataProvider = dataProvider;
      setupTriggerEventListeners();

      // Notify native with only a bridge-safe provider capability flag.
      RNZohoSalesIQ.setTriggerDataProvider({
        displayFieldsEnabled: !!dataProvider?.getDisplayFields,
      });
    },
  },
} as ZSIQTriggerTypes;
