import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "~/components/ui/button";

export function ClosingCallToAction({ signedIn }: { signedIn: boolean }) {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24">
      <div className="relative overflow-hidden rounded-2xl bg-primary px-8 py-14 text-primary-foreground sm:px-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-chart-1/40 blur-3xl"
        />
        <h2 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
          Your first lesson is a click away.
        </h2>
        <p className="mt-4 max-w-xl text-primary-foreground/70">
          No schedule, no deadlines. Start a course today and go as fast or as
          slow as suits you.
        </p>
        <Button asChild size="lg" variant="secondary" className="mt-8">
          <Link to={signedIn ? "/dashboard" : "/signup"}>
            {signedIn ? "Go to your dashboard" : "Get started for free"}
            <ArrowRight className="ml-1 size-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

const footerLink =
  "text-muted-foreground transition-colors hover:text-foreground";

export function SiteFooter({ signedIn }: { signedIn: boolean }) {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="flex items-center gap-2 font-bold tracking-tight">
            <span aria-hidden className="size-2 rounded-full bg-chart-1" />
            Cadence
          </p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            Learn to code, at your own pace.
          </p>
        </div>
        <nav aria-label="Footer" className="flex gap-8 text-sm">
          <Link to="/courses" className={footerLink}>
            Courses
          </Link>
          {signedIn ? (
            <Link to="/dashboard" className={footerLink}>
              Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className={footerLink}>
                Log in
              </Link>
              <Link to="/signup" className={footerLink}>
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </footer>
  );
}
