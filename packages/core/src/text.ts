/** Tags written in a text, such as #sales or #مبيعات, without repeats. */
export function tagsIn(text: string): string[] {
  const found = text.matchAll(/(?<=^|[\s(])#([\p{L}\p{M}\p{N}_/-]+)/gu);
  return [...new Set([...found].map((match) => match[1]!.normalize("NFC").toLowerCase()))];
}

/**
 * The words between two positions, or null when the range is not usable.
 * Positions count UTF-16 code units, as JavaScript, Swift's NSString and the
 * browser selection API do.
 */
export function wordsAt(text: string, start: number, end: number): string | null {
  if (start < 0 || end > text.length || start >= end) return null;
  const words = text.slice(start, end);
  // A range that cuts a character such as an emoji in half is a mistake.
  return words.isWellFormed() ? words : null;
}

/** PostgreSQL cannot store NUL, and half characters would be silently changed. */
export function isStorable(text: string): boolean {
  return !text.includes("\u0000") && text.isWellFormed();
}
