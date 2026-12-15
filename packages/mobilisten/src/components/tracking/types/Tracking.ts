/**
 * Provides the APIs that track the path of the visitor in your app. The `Tracking` APIs work like the native
 * `ZohoSalesIQ.Tracking` API. Operators can then see which screens the visitor viewed.
 */
export interface ZSIQTrackingTypes {
  /** The methods under `ZohoSalesIQ.Tracking` that track the path of the visitor. */
  Tracking: {
    /**
     * Records the title of the screen that the visitor is viewing. The title is added to
     * the path of the visitor in the SalesIQ operator console.
     *
     * Call this method each time the visitor moves to a new screen, so that the path stays accurate.
     *
     * @param title - A title for the current screen that a person can read, for example `"Cart"` or `"Product — Shoes"`.
     *
     * @example
     * ```ts
     * ZohoSalesIQ.Tracking.setPageTitle('Checkout');
     * ```
     */
    setPageTitle: (title: string) => void;
  };
}
