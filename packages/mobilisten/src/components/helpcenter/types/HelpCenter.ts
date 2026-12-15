import type { CallbackError } from '../../../types/ZSIQWrapperTypes';

export interface ZSIQHelpCenterTypes {
  /** Provides the APIs for the SalesIQ Help Center, which opens the AI assistant, the Knowledge Base, or a live chat with an operator. */
  HelpCenter: {
    /**
     * Opens the Help Center. Based on your configuration, an AI assistant, the Knowledge Base,
     * or a live chat with an operator answers the visitor.
     *
     * @param question - A question that starts the conversation. This is optional.
     * @returns A promise that resolves with `true` when the Help Center opens. If it fails, the promise rejects with a {@link CallbackError}.
     *
     * @example
     * ```ts
     * // Open the Help Center
     * ZohoSalesIQ.HelpCenter.ask();
     *
     * // Open with a prefilled question
     * ZohoSalesIQ.HelpCenter.ask('How can I reset my password?')
     *   .catch((error) => console.error(`Error code: ${error.code}, message: ${error.message}`));
     * ```
     */
    ask: (question?: string) => Promise<boolean>;
  };
}
