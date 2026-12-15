export class SIQFileMessageTheme {
  incomingTitleColor = 'null';
  incomingSubTitleColor = 'null';
  outgoingTitleColor = 'null';
  outgoingSubTitleColor = 'null';
  incomingFileViewBackgroundColor = 'null';
  outgoingFileViewBackgroundColor = 'null';
  // The keys that the bundled iOS SDK (11.1.0) reads, so they are the ones sent to it.
  incomingCommentBackgoundColor = 'null';
  outgoingCommentBackgoundColor = 'null';

  /** The background color of the comment in an incoming file message. */
  get incomingCommentBackgroundColor(): string {
    return this.incomingCommentBackgoundColor;
  }
  set incomingCommentBackgroundColor(color: string) {
    this.incomingCommentBackgoundColor = color;
  }

  /** The background color of the comment in an outgoing file message. */
  get outgoingCommentBackgroundColor(): string {
    return this.outgoingCommentBackgoundColor;
  }
  set outgoingCommentBackgroundColor(color: string) {
    this.outgoingCommentBackgoundColor = color;
  }
}
