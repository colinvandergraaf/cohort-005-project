import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "~/components/ui/button";
import type {
  CatalogueStats,
  LandingCourse,
  SpotlightLesson,
} from "~/modules/landing/index.server";
import { SpotlightCard } from "./spotlight-card";

type HeroProps = {
  stats: CatalogueStats;
  spotlight: LandingCourse | undefined;
  spotlightLessons: SpotlightLesson[];
  signedIn: boolean;
};

export function Hero({
  stats,
  spotlight,
  spotlightLessons,
  signedIn,
}: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_15%_0%,color-mix(in_oklch,var(--chart-1)_18%,transparent),transparent),radial-gradient(ellipse_50%_40%_at_90%_30%,color-mix(in_oklch,var(--chart-2)_14%,transparent),transparent)]"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 pt-20 pb-24 lg:grid-cols-[1.15fr_1fr] lg:pt-28">
        <div>
          <HeroCopy signedIn={signedIn} />
          <StatRow stats={stats} />
        </div>
        {spotlight && (
          <SpotlightCard course={spotlight} lessons={spotlightLessons} />
        )}
      </div>
    </section>
  );
}

function HeroCopy({ signedIn }: { signedIn: boolean }) {
  return (
    <>
      <p className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground">
        <span aria-hidden className="size-1.5 rounded-full bg-chart-2" />
        Courses for developers, by developers
      </p>
      <h1 className="mt-6 text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
        Learn to code,{" "}
        <span className="block bg-gradient-to-r from-chart-1 to-chart-5 bg-clip-text text-transparent">
          at your own pace.
        </span>
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
        Structured courses built by experienced instructors. Work through
        bite-sized lessons, check yourself with quizzes, and pick up exactly
        where you left off.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Button asChild size="lg">
          <Link to="/courses">
            Browse courses
            <ArrowRight className="ml-1 size-4" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          {signedIn ? (
            <Link to="/dashboard">Continue learning</Link>
          ) : (
            <Link to="/signup">Create a free account</Link>
          )}
        </Button>
      </div>
    </>
  );
}

function StatRow({ stats }: { stats: CatalogueStats }) {
  const items = [
    { value: stats.courses, label: stats.courses === 1 ? "course" : "courses" },
    { value: stats.lessons, label: stats.lessons === 1 ? "lesson" : "lessons" },
    {
      value: stats.instructors,
      label: stats.instructors === 1 ? "instructor" : "instructors",
    },
  ];
  return (
    <dl className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-border pt-8">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="sr-only">{item.label}</dt>
          <dd className="text-3xl font-bold tabular-nums tracking-tight">
            {item.value}
            <span className="ml-2 text-sm font-medium text-muted-foreground">
              {item.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
