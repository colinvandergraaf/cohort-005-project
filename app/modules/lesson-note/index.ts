import { draftStatus, type NoteDraftStatus } from "./lib/draft-status";

export type { NoteDraftStatus };

/**
 * What the lesson note editor shows for a draft: its length against the
 * limit, whether it differs from the saved note, and whether Save may submit.
 * Mirrors the save-note action, which trims the body and rejects an empty or
 * over-long note.
 */
export function noteDraftStatus(
  draft: string,
  savedBody: string | null
): NoteDraftStatus {
  return draftStatus(draft, savedBody);
}
