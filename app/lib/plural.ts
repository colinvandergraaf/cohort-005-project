// Only for nouns whose plural adds an "s".

/** "lesson" for one, "lessons" for any other count. */
export function pluralNoun(count: number, noun: string) {
  return count === 1 ? noun : `${noun}s`;
}

/** "1 lesson", "3 lessons". */
export function plural(count: number, noun: string) {
  return `${count} ${pluralNoun(count, noun)}`;
}
