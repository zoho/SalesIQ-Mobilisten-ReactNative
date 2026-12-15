/** The severity level of a debug log entry. */
type LogTypes = 'INFO_LOG' | 'WARNING_LOG' | 'ERROR_LOG';

export interface ZSIQLoggerTypes {
  /** Provides the APIs for the SalesIQ debug logger. With them, you can turn on app log requests, and write or read logs on iOS. */
  Logger: {
    /** The info log severity level. */
    INFO: LogTypes;
    /** The warning log severity level. */
    WARNING: LogTypes;
    /** The error log severity level. */
    ERROR: LogTypes;

    /**
     * Lets your operators ask the visitor for the debug logs of your app. Pass a boolean to turn the request app log feature on or off in the SalesIQ chat window.
     * @param value - `true` to turn on the request app log feature for operators, or `false` to turn it off.
     * @returns
     */
    setEnabled: (value: boolean) => void;

    /**
     * Checks whether the logger is turned on.
     * @param callback - Called with `true` if the logger is on, or with `false` otherwise.
     * @returns
     */
    isEnabled: (callback?: (enabled: boolean) => void) => void;

    /**
     * Sets the path where the SDK records and stores the debug logs.
     *
     * When you use this API, the SDK writes the logs to the given path. Otherwise, it saves them in the default path.
     * @param url - The path in the file system where the SDK records and stores the debug logs.
     * @returns
     */
    setPathForiOS: (url: string) => void;

    /**
     * Clears the debug logs that the SDK wrote.
     *
     * @returns
     */
    clearLogsForiOS: () => void;

    /**
     * Writes a debug log entry on iOS. Logs are off by default. Before you call {@link ZSIQLoggerTypes.Logger ZohoSalesIQ.Logger.writeLogForiOS()}, turn on the logger with `ZohoSalesIQ.Logger.setEnabled(true)`.
     *
     * @param log - The text of the log message to write.
     * @param level - The severity level of the log entry, which is `INFO_LOG`, `WARNING_LOG`, or `ERROR_LOG`.
     * @param callback - Called with `true` if the log was written, or with `false` otherwise.
     * @returns
     */
    writeLogForiOS: (
      log: string,
      level: LogTypes,
      callback?: (success: boolean) => void
    ) => void;
  };
}
