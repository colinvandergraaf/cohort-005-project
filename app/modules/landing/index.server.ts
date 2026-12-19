import { db } from "~/db";
import { getLanding, type Db } from "./lib/landing";

export type {
  CatalogueStats,
  Landing,
  LandingCourse,
  SpotlightLesson,
} from "./lib/landing";

/** The landing page's data, bound to a database. Tests pass a test database. */
export function createLanding(database: Db) {
  return {
    /**
     * The published catalogue's figures, its newest courses (each with its
     * lesson count), and the opening lessons of the newest one. Only
     * published courses count. Empty catalogue: zeros and empty lists.
     */
    get() {
      return getLanding(database, { courseLimit: 3, spotlightLessonLimit: 4 });
    },
  };
}

// Pure so a route importing this only for its loader doesn't pull the
// database into the client bundle (see `~/db`).
export const landing = /* @__PURE__ */ createLanding(db);
