/** The timeouts that you set with {@link ZSIQWrapperTypes.setTimeout ZohoSalesIQ.setTimeout()}, like the native Android `SalesIQTimeoutType`. */
export enum SalesIQTimeoutType {
  /**
   * How long the SDK waits for your provider to return the secret fields. If the provider has not
   * answered in that time, the SDK sends the request without secret fields. The default is 5000 ms
   * on Android. On iOS, the SDK waits until the provider answers, unless you set this timeout.
   */
  SECRET_FIELDS = 'SECRET_FIELDS',
  /**
   * How long the SDK waits for your provider to return the display fields, for conversations and for
   * triggers. If the provider has not answered in that time, the SDK sends only the visitor information
   * that it already has. The default is 5000 ms on Android and 2000 ms on iOS.
   */
  DISPLAY_FIELDS = 'DISPLAY_FIELDS',
}
