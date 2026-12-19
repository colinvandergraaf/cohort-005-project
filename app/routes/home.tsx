import { eq } from "drizzle-orm";
import type { Route } from "./+types/home";
import { DevUI } from "~/components/dev-ui";
import { Hero } from "~/components/landing/hero";
import { Features } from "~/components/landing/features";
import { NewestCourses } from "~/components/landing/newest-courses";
import { ClosingCallToAction, SiteFooter } from "~/components/landing/closing";
import { SiteHeader } from "~/components/landing/site-header";
import { db } from "~/db";
import { users } from "~/db/schema";
import { getCurrentUserId, getDevCountry } from "~/lib/session";
import { getCountryTierInfo, COUNTRIES } from "~/lib/ppp";
import { landing } from "~/modules/landing/index.server";

export function meta() {
  return [
    { title: "Cadence — Learn at your own pace" },
    {
      name: "description",
      content:
        "A modern course platform for developers. Browse courses, track your progress, and learn at your own pace.",
    },
  ];
}

export async function loader({ request }: Route.LoaderArgs) {
  const currentUserId = await getCurrentUserId(request);
  const currentUser = currentUserId
    ? db.select().from(users).where(eq(users.id, currentUserId)).get()
    : null;
  const devCountry = await getDevCountry(request);

  return {
    ...landing.get(),
    users: db
      .select({ id: users.id, name: users.name, role: users.role })
      .from(users)
      .all(),
    currentUser: currentUser
      ? { id: currentUser.id, name: currentUser.name, role: currentUser.role }
      : null,
    devCountry,
    countryTierInfo: getCountryTierInfo(devCountry),
    countries: COUNTRIES,
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const { stats, newestCourses, spotlightLessons, currentUser } = loaderData;
  const signedIn = currentUser !== null;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader signedIn={signedIn} />
      <main>
        <Hero
          stats={stats}
          spotlight={newestCourses[0]}
          spotlightLessons={spotlightLessons}
          signedIn={signedIn}
        />
        <Features />
        <NewestCourses courses={newestCourses} />
        <ClosingCallToAction signedIn={signedIn} />
      </main>
      <SiteFooter signedIn={signedIn} />
      <DevUI
        users={loaderData.users}
        currentUser={currentUser}
        devCountry={loaderData.devCountry}
        countryTierInfo={loaderData.countryTierInfo}
        countries={loaderData.countries}
      />
    </div>
  );
}
