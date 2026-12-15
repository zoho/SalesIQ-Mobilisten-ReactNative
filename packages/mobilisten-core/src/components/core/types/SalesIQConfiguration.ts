/**
 * This file has the configuration class of SalesIQ, which holds
 * the App Key, the Access Key, and an optional call view mode.
 * Use the SalesIQConfiguration class to initialize the SDK
 * and manage its configuration settings in your app.
 * Parameters:
 * - appKey: The unique key that you generated in SalesIQ.
 * - accessKey: The Access Key of the brand.
 * - androidCallViewMode: An optional parameter that sets the call view mode.
 */

/**
 * The style of the in-app call status view on Android.
 */
export enum SalesIQCallViewMode {
  /** Shows the status of the ongoing call as a banner. */
  BANNER = 'BANNER',
  /** Shows the status of the ongoing call as a floating view. */
  FLOATING = 'FLOATING',
}

/**
 * The configuration of one font role in {@link SalesIQFonts}, for example regular or medium.
 */
export interface SalesIQFontConfig {
  /** The path or name of the font to use. */
  path?: string;
}

/**
 * The custom fonts for all of the SDK UI.
 * Note: On Android, the SDK passes them to the native configuration. The native iOS SDK
 * has no matching configuration option.
 */
export interface SalesIQFonts {
  /** The font for text with regular weight. */
  regular?: SalesIQFontConfig;
  /** The font for text with medium weight. */
  medium?: SalesIQFontConfig;
}

/**
 * The configuration that initializes the SalesIQ SDK.
 */
export interface SalesIQConfiguration {
  /** The App Key that you generated for your app in the SalesIQ portal. */
  appKey: string;
  /** The Access Key that you generated for your brand in the SalesIQ portal. */
  accessKey: string;
  /** The style of the in-app call status view. This works only on Android. */
  androidCallViewMode?: SalesIQCallViewMode | null;
  /**
   * The custom fonts for the SDK UI. This works only on Android.
   */
  fonts?: SalesIQFonts | null;
}
