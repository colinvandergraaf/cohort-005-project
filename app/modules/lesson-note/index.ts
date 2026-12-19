import { draftStatus, type NoteDraftStatus } from "./lib/draft-status";
import { noteBody } from "./lib/note-body";

export type { NoteDraftStatus };

/**
 * A note body as the save-note action accepts it: trimmed, not empty, and
 * within the length limit. The editor checks a draft against the same rules.
 */
export const noteBodySchema = noteBody;

/**
 * What the lesson note editor shows for a draft: its length against the
 * limit, whether it differs from the saved note, and whether Save may submit.
 * Save is allowed only for a draft that `noteBodySchema` accepts.
 */
export function noteDraftStatus(
  draft: string,
  savedBody: string | null
): NoteDraftStatus {
  return draftStatus(draft, savedBody);
}
