import RNZohoSalesIQ from '../../commons/utils';
import type { ZSIQTrackingTypes } from './types/Tracking';

/**
 * Provides the `Tracking` APIs, which track the path of the visitor. They work like the native `ZohoSalesIQ.Tracking` API.
 */
export const ZSIQTracking = {
  Tracking: {
    setPageTitle: function (title: string) {
      RNZohoSalesIQ.setPageTitle(title);
    },
  },
} as ZSIQTrackingTypes;
