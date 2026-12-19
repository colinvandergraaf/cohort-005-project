import { MAX_NOTE_LENGTH } from "~/lib/notes";
import { noteBody } from "./note-body";

export type NoteDraftStatus = {
  /** Characters the server will store: it trims the body before saving. */
  length: number;
  max: number;
  tooLong: boolean;
  /** The draft differs from what is saved, ignoring the whitespace the server trims. */
  unsaved: boolean;
  canSave: boolean;
};

export function draftStatus(
  draft: string,
  savedBody: string | null
): NoteDraftStatus {
  const trimmed = draft.trim();
  const length = trimmed.length;
  const tooLong = length > MAX_NOTE_LENGTH;
  const unsaved = trimmed !== (savedBody ?? "");

  return {
    length,
    max: MAX_NOTE_LENGTH,
    tooLong,
    unsaved,
    canSave: unsaved && noteBody.safeParse(draft).success,
  };
}
