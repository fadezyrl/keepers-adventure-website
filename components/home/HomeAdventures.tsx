import { Suspense } from "react";
import { AdventuresSkeleton } from "@/components/adventures/AdventuresSkeleton";
import { PastAdventures } from "@/components/home/PastAdventures";
import { UpcomingAdventures } from "@/components/home/UpcomingAdventures";
import { isPastAdventure, isUpcomingAdventure } from "@/lib/adventures";
import { getPublicAdventures } from "@/lib/api";

const PastAdventuresLoader = async (): Promise<React.ReactElement> => {
  const pastRes = await getPublicAdventures({ limit: 12, scope: "past" });
  const past = (pastRes.data?.items || []).filter(isPastAdventure);
  return <PastAdventures adventures={past} error={pastRes.error} />;
};

const UpcomingAdventuresLoader = async (): Promise<React.ReactElement> => {
  const upcomingRes = await getPublicAdventures({
    limit: 12,
    scope: "upcoming",
  });
  const upcoming = (upcomingRes.data?.items || []).filter(isUpcomingAdventure);
  return (
    <UpcomingAdventures adventures={upcoming} error={upcomingRes.error} />
  );
};

export const HomePastAdventures = (): React.ReactElement => (
  <Suspense
    fallback={
      <section className="surface-light bg-keepers-warm section-band">
        <div className="section-pad">
          <p className="eyebrow">Archive</p>
          <h2 className="mt-4 font-display text-4xl text-keepers-ink">
            Past Adventures
          </h2>
          <AdventuresSkeleton
            tone="light"
            label="Loading past adventures"
          />
        </div>
      </section>
    }
  >
    <PastAdventuresLoader />
  </Suspense>
);

export const HomeUpcomingAdventures = (): React.ReactElement => (
  <Suspense
    fallback={
      <section className="bg-keepers-black section-band">
        <div className="section-pad">
          <p className="eyebrow">Adventures</p>
          <h2 className="mt-4 font-display text-4xl text-keepers-ivory">
            Upcoming Adventures
          </h2>
          <AdventuresSkeleton label="Loading upcoming adventures" />
        </div>
      </section>
    }
  >
    <UpcomingAdventuresLoader />
  </Suspense>
);
