/** Input limits shared by the client (to guide) and the server (to enforce). */
export const LIMITS = {
  /** Room for `totalChars` of text at up to four bytes each, plus JSON overhead. */
  bodyBytes: 400_000,
  messageChars: 4_000,
  replyChars: 8_000,
  topicChars: 200,
  propositionChars: 300,
  positionChars: 300,
  objectiveChars: 120,
  noteChars: 2_000,
  titleChars: 120,
  /** Messages of history accepted with a debate turn. */
  historyMessages: 40,
  /** Messages accepted for whole-debate analysis. */
  transcriptMessages: 80,
  totalChars: 80_000,
} as const;
