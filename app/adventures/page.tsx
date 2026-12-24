import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AdventureFilters } from "@/components/adventures/AdventureFilters";
import { PastAdventures } from "@/components/home/PastAdventures";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import MediaImage from "@/components/ui/MediaImage";
import {
  formatDifficulty,
  formatLongDate,
  formatTime,
  getAdventureCoverSrc,
  getAdventureLocation,
  isPastAdventure,
  isUpcomingAdventure,
} from "@/lib/adventures";
import { getPublicAdventures } from "@/lib/api";
import { buildMetadata } from "@/lib/site";
import { getWebsiteContent } from "@/lib/website-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getWebsiteContent();
  return buildMetadata({
    title: seo.pages.adventures?.title || "Adventures",
    description:
      seo.pages.adventures?.description ||
      "Discover published Keepers Adventures expeditions — locations, dates, difficulty, and registration availability.",
    path: "/adventures",
    image: seo.ogImageUrl,
    siteName: seo.siteName,
  });
}

type PageProps = {
  searchParams: Promise<{ q?: string; difficulty?: string }>;
};

export default async function AdventuresPage({
  searchParams,
}: PageProps): Promise<React.ReactElement> {
  const { q, difficulty } = await searchParams;
  const [{ adventures: copy }, upcomingRes, pastRes] = await Promise.all([
    getWebsiteContent(),
    getPublicAdventures({
      q,
      difficulty,
      limit: 30,
      scope: "upcoming",
    }),
    getPublicAdventures({
      q,
      difficulty,
      limit: 30,
      scope: "past",
    }),
  ]);

  const items = (upcomingRes.data?.items || []).filter(isUpcomingAdventure);
  const past = (pastRes.data?.items || []).filter(isPastAdventure);

  return (
    <div className="pt-28 md:pt-32">
      <div className="section-pad pb-10">
        <SectionHeading eyebrow={copy.pageEyebrow} title={copy.headline} />
        <p
          className="mt-6 max-w-2xl text-keepers-greige"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          {copy.support} {copy.pageNote}
        </p>
        <Suspense fallback={null}>
          <AdventureFilters
            searchPlaceholder={copy.searchPlaceholder}
            filterLabel={copy.filterLabel}
            searchingLabel={copy.searchingLabel}
            allDifficultiesLabel={copy.allDifficultiesLabel}
          />
        </Suspense>
      </div>

      <div className="section-pad pb-16">
        {upcomingRes.error ? (
          <EmptyState title={copy.errorTitle} message={copy.errorMessage} />
        ) : items.length === 0 ? (
          <EmptyState
            title={q || difficulty ? copy.emptyFilterTitle : copy.emptyTitle}
            message={q || difficulty ? copy.emptyFilterMessage : copy.empty}
          />
        ) : (
          <div className="upcoming-showcase">
            {items.map((trip, index) => (
              <article
                key={trip.id}
                data-reveal="rise"
                style={{ ["--reveal-delay" as string]: `${(index % 4) * 80}ms` }}
                className="upcoming-card group overflow-hidden bg-keepers-charcoal"
              >
                <div className="upcoming-card-media relative min-h-[220px]">
                  <MediaImage
                    src={getAdventureCoverSrc(trip, index, copy.fallbackCoverUrl)}
                    alt={trip.title}
                    sizes="(max-width: 900px) 100vw, 42vw"
                    className="transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 md:p-8">
                  <div>
                    <p className="eyebrow text-keepers-sand">
                      {formatLongDate(trip.date) || copy.dateTba}
                      {formatTime(trip.time) ? ` · ${formatTime(trip.time)}` : ""}
                      {formatDifficulty(trip.difficulty)
                        ? ` · ${formatDifficulty(trip.difficulty)}`
                        : ""}
                    </p>
                    <h2 className="mt-3 font-display text-3xl text-keepers-ivory">
                      {trip.title}
                    </h2>
                    <p className="mt-2 text-keepers-greige">
                      {getAdventureLocation(trip) || copy.locationTba}
                    </p>
                    {trip.description ? (
                      <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-keepers-stone">
                        {trip.description}
                      </p>
                    ) : null}
                  </div>
                  <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs uppercase tracking-[0.12em] text-keepers-greige">
                      {trip.registrationAvailability === "open"
                        ? copy.registrationOpen
                        : trip.registrationAvailability === "full"
                          ? copy.registrationFull
                          : copy.registrationUnavailable}
                    </span>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <Link
                        href={`/adventures/${trip.id}`}
                        className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-keepers-greige hover:text-keepers-ivory"
                      >
                        {copy.viewAdventure}
                      </Link>
                      <Link
                        href={`/join/${trip.id}`}
                        className="inline-flex items-center justify-center bg-keepers-orange px-5 py-3 text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-keepers-black"
                      >
                        {copy.joinAdventure}
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <PastAdventures adventures={past} error={pastRes.error} />
    </div>
  );
}
