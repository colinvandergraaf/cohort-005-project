import { db } from "~/db";
import { getLanding, type Db } from "./lib/landing";

export type {
  CatalogueStats,
  Landing,
  LandingCourse,
  Spotlight,
  SpotlightLesson,
} from "./lib/landing";

/** The landing page's data, bound to a database. Tests pass a test database. */
export function createLanding(database: Db) {
  return {
    /**
     * The published catalogue's figures, its three newest courses (each with
     * its lesson count), and a spotlight on the newest one with its first four
     * lessons. Only published courses count. Empty catalogue: zeros, an empty
     * list and no spotlight.
     */
    get() {
      return getLanding(database);
    },
  };
}

// Pure so a route importing this only for its loader doesn't pull the
// database into the client bundle (see `~/db`).
export const landing = /* @__PURE__ */ createLanding(db);
