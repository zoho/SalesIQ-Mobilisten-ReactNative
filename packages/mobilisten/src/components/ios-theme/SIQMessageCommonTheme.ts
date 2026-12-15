import { SIQProgressButtonTheme } from './SIQProgressButtonTheme';
import { SIQReplyViewTheme } from './SIQReplyViewTheme';

export class SIQMessageCommonTheme {
  botTypingIndicatorStyle: number | null = null; // Int
  messageSenderNameColor = 'null';
  outgoingBackgroundColor = 'null';
  outgoingTextColor = 'null';
  outgoingBorderColor = 'null';
  outgoingTimeTextColor = 'null';
  outgoingTimeIconColor = 'null';
  incomingBackgroundColor = 'null';
  incomingTextColor = 'null';
  incomingBorderColor = 'null';
  incomingTimeTextColor = 'null';
  incomingTimeIconColor = 'null';
  incomingTextTimeColor = 'null';
  outgoingTextTimeColor = 'null';
  messageStatusIconColor = 'null';
  incomingMessageEditedTagColor = 'null';
  outgoingMessageEditedTagColor = 'null';
  incomingMessageTimeStampColor = 'null';
  outgoingMessageTimeStampColor = 'null';
  incomingDeletedMessageColor = 'null';
  outgoingDeletedMessageColor = 'null';
  deletingMessageTitleColor = 'null';
  deliveryStatusIconColor = 'null';
  // The key that the bundled iOS SDK (11.1.0) reads, so it is the one sent to it.
  repliedMessageHighLightColor = 'null';
  incomingMessageReplyIconColor = 'null';
  outgoingMessageReplyIconColor = 'null';
  incomingProgressButton = new SIQProgressButtonTheme();
  outgoingProgressButton = new SIQProgressButtonTheme();
  outgoingRepliedMessage = new SIQReplyViewTheme();
  incomingRepliedMessage = new SIQReplyViewTheme();

  /** The highlight color of a replied message. */
  get repliedMessageHighlightColor(): string {
    return this.repliedMessageHighLightColor;
  }
  set repliedMessageHighlightColor(color: string) {
    this.repliedMessageHighLightColor = color;
  }
}
