import { asc, count, countDistinct, desc, eq, inArray } from "drizzle-orm";
import type { BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import type * as schema from "~/db/schema";
import {
  categories,
  courses,
  CourseStatus,
  lessons,
  modules,
  users,
} from "~/db/schema";

export type Db = BetterSQLite3Database<typeof schema>;

export type CatalogueStats = {
  courses: number;
  lessons: number;
  instructors: number;
};

export type LandingCourse = {
  id: number;
  title: string;
  slug: string;
  description: string;
  coverImageUrl: string | null;
  instructorName: string;
  categoryName: string;
  lessonCount: number;
};

export type SpotlightLesson = { id: number; title: string };

/** The newest course, with its first lessons in the order a learner meets them. */
export type Spotlight = { course: LandingCourse; lessons: SpotlightLesson[] };

export type Landing = {
  stats: CatalogueStats;
  newestCourses: LandingCourse[];
  /** Null when no course is published. */
  spotlight: Spotlight | null;
};

const NEWEST_COURSE_LIMIT = 3;
const SPOTLIGHT_LESSON_LIMIT = 4;

const isPublished = eq(courses.status, CourseStatus.Published);

function getStats(db: Db): CatalogueStats {
  const catalogue = db
    .select({
      courses: countDistinct(courses.id),
      instructors: countDistinct(courses.instructorId),
    })
    .from(courses)
    .where(isPublished)
    .get() ?? { courses: 0, instructors: 0 };

  const lessonTotal = db
    .select({ lessons: count(lessons.id) })
    .from(lessons)
    .innerJoin(modules, eq(lessons.moduleId, modules.id))
    .innerJoin(courses, eq(modules.courseId, courses.id))
    .where(isPublished)
    .get() ?? { lessons: 0 };

  return { ...catalogue, lessons: lessonTotal.lessons };
}

function getNewestCourses(db: Db, limit: number): LandingCourse[] {
  const rows = db
    .select({
      id: courses.id,
      title: courses.title,
      slug: courses.slug,
      description: courses.description,
      coverImageUrl: courses.coverImageUrl,
      instructorName: users.name,
      categoryName: categories.name,
    })
    .from(courses)
    .innerJoin(users, eq(courses.instructorId, users.id))
    .innerJoin(categories, eq(courses.categoryId, categories.id))
    .where(isPublished)
    .orderBy(desc(courses.createdAt), desc(courses.id))
    .limit(limit)
    .all();

  const lessonCounts = countLessons(
    db,
    rows.map((row) => row.id)
  );
  return rows.map((row) => ({
    ...row,
    lessonCount: lessonCounts.get(row.id) ?? 0,
  }));
}

function countLessons(db: Db, courseIds: number[]) {
  const rows = db
    .select({ courseId: modules.courseId, lessons: count(lessons.id) })
    .from(lessons)
    .innerJoin(modules, eq(lessons.moduleId, modules.id))
    .where(inArray(modules.courseId, courseIds))
    .groupBy(modules.courseId)
    .all();
  return new Map(rows.map((row) => [row.courseId, row.lessons]));
}

function getFirstLessons(db: Db, courseId: number, limit: number) {
  return db
    .select({ id: lessons.id, title: lessons.title })
    .from(lessons)
    .innerJoin(modules, eq(lessons.moduleId, modules.id))
    .where(eq(modules.courseId, courseId))
    .orderBy(asc(modules.position), asc(lessons.position))
    .limit(limit)
    .all();
}

export function getLanding(db: Db): Landing {
  const newestCourses = getNewestCourses(db, NEWEST_COURSE_LIMIT);
  const newest = newestCourses[0];
  return {
    stats: getStats(db),
    newestCourses,
    spotlight: newest
      ? {
          course: newest,
          lessons: getFirstLessons(db, newest.id, SPOTLIGHT_LESSON_LIMIT),
        }
      : null,
  };
}
