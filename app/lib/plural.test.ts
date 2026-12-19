import { describe, expect, it } from "vitest";
import { plural, pluralNoun } from "./plural";

describe("plural", () => {
  it("keeps the noun singular for exactly one", () => {
    expect(plural(1, "lesson")).toBe("1 lesson");
  });

  it("adds an s for zero and for more than one", () => {
    expect(plural(0, "lesson")).toBe("0 lessons");
    expect(plural(2, "lesson")).toBe("2 lessons");
  });
});

describe("pluralNoun", () => {
  it("returns the noun alone, singular only for one", () => {
    expect(pluralNoun(1, "course")).toBe("course");
    expect(pluralNoun(3, "course")).toBe("courses");
  });
});
