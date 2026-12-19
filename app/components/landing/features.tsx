import {
  Bookmark,
  CircleCheck,
  Layers,
  Route as RouteIcon,
} from "lucide-react";

const FEATURES = [
  {
    icon: Layers,
    tint: "bg-chart-1/15 text-chart-1",
    title: "Structured, not scattered",
    body: "Every course is broken into modules and short lessons, so you always know what comes next.",
  },
  {
    icon: CircleCheck,
    tint: "bg-chart-2/15 text-chart-2",
    title: "Quizzes that check you",
    body: "Test what you've learned before moving on, instead of finding the gaps three lessons later.",
  },
  {
    icon: RouteIcon,
    tint: "bg-chart-3/15 text-chart-3 dark:text-chart-2",
    title: "Progress that follows you",
    body: "Your progress is saved per lesson. Close the tab and pick up exactly where you stopped.",
  },
  {
    icon: Bookmark,
    tint: "bg-chart-5/15 text-chart-5",
    title: "Notes and bookmarks",
    body: "Keep your own notes beside each lesson and save the ones you want to come back to.",
  },
];

export function Features() {
  return (
    <section className="border-y border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-chart-1">Why Cadence</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Built for actually finishing a course
          </h2>
        </div>
        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <li key={feature.title}>
              <div
                className={`flex size-10 items-center justify-center rounded-lg ${feature.tint}`}
              >
                <feature.icon className="size-5" />
              </div>
              <h3 className="mt-4 font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
