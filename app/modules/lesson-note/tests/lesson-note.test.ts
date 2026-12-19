import { describe, it, expect } from "vitest";
import { noteBodySchema, noteDraftStatus } from "../index";
import { MAX_NOTE_LENGTH } from "~/lib/notes";

describe("noteDraftStatus", () => {
  it("cannot save an empty draft when there is no note yet", () => {
    expect(noteDraftStatus("", null)).toEqual({
      length: 0,
      max: MAX_NOTE_LENGTH,
      tooLong: false,
      unsaved: false,
      canSave: false,
    });
  });

  it("can save a new draft that has text", () => {
    const status = noteDraftStatus("Generics are functions for types", null);
    expect(status.unsaved).toBe(true);
    expect(status.canSave).toBe(true);
    expect(status.length).toBe(32);
  });

  it("treats a draft equal to the saved note as saved", () => {
    const status = noteDraftStatus("Saved text", "Saved text");
    expect(status.unsaved).toBe(false);
    expect(status.canSave).toBe(false);
  });

  it("ignores the whitespace the server trims", () => {
    const status = noteDraftStatus("  Saved text\n", "Saved text");
    expect(status.length).toBe(10);
    expect(status.unsaved).toBe(false);
    expect(status.canSave).toBe(false);
  });

  it("reports an edit to the saved note as unsaved", () => {
    const status = noteDraftStatus("Saved text, then more", "Saved text");
    expect(status.unsaved).toBe(true);
    expect(status.canSave).toBe(true);
  });

  it("cannot save a whitespace-only draft over a saved note", () => {
    const status = noteDraftStatus("   ", "Saved text");
    expect(status.unsaved).toBe(true);
    expect(status.canSave).toBe(false);
  });

  it("allows a draft exactly at the limit", () => {
    const status = noteDraftStatus("a".repeat(MAX_NOTE_LENGTH), null);
    expect(status.tooLong).toBe(false);
    expect(status.canSave).toBe(true);
  });

  it("blocks a draft one character over the limit", () => {
    const status = noteDraftStatus("a".repeat(MAX_NOTE_LENGTH + 1), null);
    expect(status.tooLong).toBe(true);
    expect(status.canSave).toBe(false);
  });
});

describe("noteBodySchema", () => {
  it("trims the body it accepts", () => {
    expect(noteBodySchema.parse("  Remember this \n")).toBe("Remember this");
  });

  it("rejects a whitespace-only body", () => {
    const result = noteBodySchema.safeParse("   ");
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe(
      "Write something before saving your note."
    );
  });

  it("rejects a body over the limit", () => {
    const result = noteBodySchema.safeParse("a".repeat(MAX_NOTE_LENGTH + 1));
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toMatch(/so it was not saved/);
  });
});
