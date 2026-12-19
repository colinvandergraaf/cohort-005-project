import { describe, it, expect, beforeEach } from "vitest";
import { createTestDb, type TestDb } from "~/test/setup";
import * as schema from "~/db/schema";
import { CourseStatus, UserRole } from "~/db/schema";
import { markdown } from "~/lib/text";
import { createLanding } from "../index.server";

let db: TestDb;
let categoryId: number;
let instructorId: number;

beforeEach(() => {
  db = createTestDb();
  categoryId = addCategory("Programming");
  instructorId = addInstructor("Sarah Chen");
});

// ─── Fixtures ───
// No module writes courses, modules or lessons yet, so rows go in directly.
// Kept in one place so a schema change touches only this block.

let counter = 0;

function addCategory(name: string) {
  counter += 1;
  return db
    .insert(schema.categories)
    .values({ name, slug: `category-${counter}` })
    .returning()
    .get().id;
}

function addInstructor(name: string) {
  counter += 1;
  return db
    .insert(schema.users)
    .values({
      name,
      email: `instructor-${counter}@example.com`,
      role: UserRole.Instructor,
    })
    .returning()
    .get().id;
}

type CourseFixture = {
  title: string;
  createdAt: string;
  status?: CourseStatus;
  instructor?: number;
  category?: number;
};

function addCourse(fixture: CourseFixture) {
  counter += 1;
  return db
    .insert(schema.courses)
    .values({
      title: fixture.title,
      slug: `course-${counter}`,
      description: `About ${fixture.title}`,
      salesCopy: markdown(`## ${fixture.title}`),
      instructorId: fixture.instructor ?? instructorId,
      categoryId: fixture.category ?? categoryId,
      status: fixture.status ?? CourseStatus.Published,
      coverImageUrl: `/images/${counter}.svg`,
      createdAt: fixture.createdAt,
    })
    .returning()
    .get().id;
}

function addModule(courseId: number, position: number) {
  return db
    .insert(schema.modules)
    .values({ courseId, title: `Module ${position}`, position })
    .returning()
    .get().id;
}

function addLessons(moduleId: number, titles: string[]) {
  titles.forEach((title, index) => {
    db.insert(schema.lessons)
      .values({ moduleId, title, position: index + 1 })
      .run();
  });
}

function getLanding() {
  return createLanding(db).get();
}

describe("landing", () => {
  it("returns zeros and empty lists for an empty catalogue", () => {
    expect(getLanding()).toEqual({
      stats: { courses: 0, lessons: 0, instructors: 0 },
      newestCourses: [],
      spotlight: null,
    });
  });

  it("counts only published courses, and only their lessons and instructors", () => {
    const otherInstructor = addInstructor("Marcus Johnson");
    const otherCategory = addCategory("Design");
    const published = addCourse({ title: "A", createdAt: "2026-01-01" });
    const alsoPublished = addCourse({
      title: "B",
      createdAt: "2026-01-02",
      instructor: otherInstructor,
    });
    const draft = addCourse({
      title: "Draft",
      createdAt: "2026-01-03",
      status: CourseStatus.Draft,
      category: otherCategory,
    });
    addCourse({
      title: "Archived",
      createdAt: "2026-01-04",
      status: CourseStatus.Archived,
      instructor: addInstructor("Archie"),
    });
    addLessons(addModule(published, 1), ["one", "two"]);
    addLessons(addModule(alsoPublished, 1), ["three"]);
    addLessons(addModule(draft, 1), ["hidden", "hidden too"]);

    expect(getLanding().stats).toEqual({
      courses: 2,
      lessons: 3,
      instructors: 2,
    });
  });

  it("lists the three newest published courses, newest first", () => {
    const design = addCategory("Design");
    addCourse({ title: "Oldest", createdAt: "2026-01-01" });
    addCourse({ title: "Second", createdAt: "2026-02-01" });
    addCourse({ title: "Third", createdAt: "2026-03-01", category: design });
    addCourse({ title: "Newest", createdAt: "2026-04-01" });
    addCourse({
      title: "Unpublished",
      createdAt: "2026-05-01",
      status: CourseStatus.Draft,
    });

    const courses = getLanding().newestCourses;

    expect(courses.map((course) => course.title)).toEqual([
      "Newest",
      "Third",
      "Second",
    ]);
    expect(courses[1]).toMatchObject({
      instructorName: "Sarah Chen",
      categoryName: "Design",
      description: "About Third",
    });
    expect(courses[1].slug).toMatch(/^course-\d+$/);
    expect(courses[1].coverImageUrl).toMatch(/^\/images\/\d+\.svg$/);
  });

  it("breaks a tie on creation time by the most recently added course", () => {
    addCourse({ title: "First added", createdAt: "2026-01-01" });
    addCourse({ title: "Last added", createdAt: "2026-01-01" });

    expect(getLanding().newestCourses.map((course) => course.title)).toEqual([
      "Last added",
      "First added",
    ]);
  });

  it("counts each course's lessons across all its modules", () => {
    const busy = addCourse({ title: "Busy", createdAt: "2026-02-01" });
    addCourse({ title: "Empty", createdAt: "2026-01-01" });
    addLessons(addModule(busy, 1), ["a", "b"]);
    addLessons(addModule(busy, 2), ["c"]);

    expect(
      getLanding().newestCourses.map((course) => [
        course.title,
        course.lessonCount,
      ])
    ).toEqual([
      ["Busy", 3],
      ["Empty", 0],
    ]);
  });

  it("spotlights the newest course's first four lessons in course order", () => {
    const older = addCourse({ title: "Older", createdAt: "2026-01-01" });
    addLessons(addModule(older, 1), ["Not this one"]);
    const newest = addCourse({ title: "Newest", createdAt: "2026-02-01" });
    const second = addModule(newest, 2);
    const first = addModule(newest, 1);
    addLessons(second, ["Routing", "Middleware", "Deploying"]);
    addLessons(first, ["Welcome", "Setup"]);

    const spotlight = getLanding().spotlight;
    expect(spotlight?.course.title).toBe("Newest");
    expect(spotlight?.lessons.map((lesson) => lesson.title)).toEqual([
      "Welcome",
      "Setup",
      "Routing",
      "Middleware",
    ]);
  });
});
