import { Link } from "react-router";
import { PlayCircle, Sparkles } from "lucide-react";
import { CourseImage } from "~/components/course-image";
import { plural } from "~/lib/plural";
import type {
  Spotlight,
  SpotlightLesson,
} from "~/modules/landing/index.server";

export function SpotlightCard({ spotlight }: { spotlight: Spotlight }) {
  const { course, lessons } = spotlight;
  return (
    <Link
      to={`/courses/${course.slug}`}
      className="group relative block rounded-2xl border border-border bg-card p-3 shadow-xl shadow-foreground/5 transition-transform hover:-translate-y-1 lg:rotate-1 lg:hover:rotate-0"
    >
      <div className="relative overflow-hidden rounded-xl">
        <CourseImage
          src={course.coverImageUrl}
          alt={course.title}
          className="aspect-[16/8] w-full object-cover"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold shadow-sm">
          <Sparkles className="size-3 text-chart-1" />
          New
        </span>
      </div>
      <div className="px-3 pt-5 pb-3">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {course.categoryName} · {course.instructorName}
        </p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight group-hover:underline">
          {course.title}
        </h2>
        {lessons.length > 0 && <LessonList lessons={lessons} />}
        <p className="mt-4 text-sm text-muted-foreground">
          {plural(course.lessonCount, "lesson")} · start whenever you like
        </p>
      </div>
    </Link>
  );
}

function LessonList({ lessons }: { lessons: SpotlightLesson[] }) {
  return (
    <ol className="mt-4 divide-y divide-border rounded-lg border border-border">
      {lessons.map((lesson, index) => (
        <li
          key={lesson.id}
          className="flex items-center gap-3 px-3 py-2.5 text-sm"
        >
          <span className="w-5 text-xs font-medium tabular-nums text-muted-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="flex-1 truncate">{lesson.title}</span>
          <PlayCircle className="size-4 text-muted-foreground" />
        </li>
      ))}
    </ol>
  );
}
