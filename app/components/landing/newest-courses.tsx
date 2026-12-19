import { Link } from "react-router";
import { ArrowRight, BookOpen, User } from "lucide-react";
import { Button } from "~/components/ui/button";
import { CourseImage } from "~/components/course-image";
import type { LandingCourse } from "~/modules/landing/index.server";
import { plural } from "~/lib/plural";

export function NewestCourses({ courses }: { courses: LandingCourse[] }) {
  if (courses.length === 0) return null;
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-chart-1">
            Fresh in the catalogue
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Newest courses
          </h2>
        </div>
        <Button asChild variant="outline">
          <Link to="/courses">
            View all courses
            <ArrowRight className="ml-1 size-4" />
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <CourseTile key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}

function CourseTile({ course }: { course: LandingCourse }) {
  return (
    <Link
      to={`/courses/${course.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <CourseImage
        src={course.coverImageUrl}
        alt={course.title}
        className="aspect-video w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {course.categoryName}
        </p>
        <h3 className="mt-1 font-semibold leading-snug group-hover:underline">
          {course.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
          {course.description}
        </p>
        <div className="mt-auto flex items-center justify-between pt-5 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <User className="size-3.5" />
            {course.instructorName}
          </span>
          <span className="flex items-center gap-1.5">
            <BookOpen className="size-3.5" />
            {plural(course.lessonCount, "lesson")}
          </span>
        </div>
      </div>
    </Link>
  );
}
