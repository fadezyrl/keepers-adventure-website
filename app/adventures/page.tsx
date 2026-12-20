import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { AdventureFilters } from "@/components/adventures/AdventureFilters";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublicAdventures } from "@/lib/api";

export const metadata: Metadata = {
  title: "Adventures",
  description:
    "Discover published Keepers Adventures expeditions — locations, dates, difficulty, and registration availability.",
};

type PageProps = {
  searchParams: Promise<{ q?: string; difficulty?: string }>;
};

const formatDate = (value: string | null): string => {
  if (!value) return "Date TBA";
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(`${value}T12:00:00`));
  } catch {
    return value;
  }
};

export default async function AdventuresPage({
  searchParams,
}: PageProps): Promise<React.ReactElement> {
  const { q, difficulty } = await searchParams;
  const { data, error } = await getPublicAdventures({
    q,
    difficulty,
    limit: 30,
  });
  const items = data?.items || [];

  return (
    <div className="pt-28 md:pt-32">
      <div className="section-pad pb-10">
        <SectionHeading
          eyebrow="Discover"
          title="YOUR NEXT ADVENTURE AWAITS."
        />
        <p
          className="mt-6 max-w-2xl text-keepers-greige"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          Published adventures from the Keepers platform. Registration is
          completed by approved members in the Keepers App.
        </p>
        <Suspense fallback={null}>
          <AdventureFilters />
        </Suspense>
      </div>

      <div className="section-pad pb-24">
        {error ? (
          <EmptyState
            title="Unable to load adventures"
            message="The Keepers API could not be reached. Check that the backend is running and KEEPERS_API_URL is configured."
          />
        ) : items.length === 0 ? (
          <EmptyState
            title="No matching adventures"
            message="No published adventures match your filters right now."
          />
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {items.map((trip, index) => (
              <article
                key={trip.id}
                data-reveal="rise"
                style={{ ["--reveal-delay" as string]: `${(index % 4) * 80}ms` }}
                className="group grid overflow-hidden border border-[var(--keepers-line)] bg-keepers-charcoal md:grid-cols-[0.9fr_1.1fr]"
              >
                <div className="relative min-h-[220px]">
                  <Image
                    src={
                      trip.coverImage ||
                      `/media/trips/${["liwa", "hatta", "jebel", "empty-quarter", "fossil", "night-drive"][index % 6]}.jpg`
                    }
                    alt=""
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 md:p-8">
                  <div>
                    <p className="eyebrow text-keepers-sand">
                      {formatDate(trip.date)}
                      {trip.difficulty ? ` · ${trip.difficulty}` : ""}
                    </p>
                    <h2 className="mt-3 font-display text-3xl text-keepers-ivory">
                      {trip.title}
                    </h2>
                    <p className="mt-2 text-keepers-greige">
                      {trip.locationLabel || trip.destination || "Location TBA"}
                    </p>
                    {trip.description ? (
                      <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-keepers-stone">
                        {trip.description}
                      </p>
                    ) : null}
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.12em] text-keepers-greige">
                      {trip.registrationAvailability === "open"
                        ? "Registration open"
                        : trip.registrationAvailability === "full"
                          ? "Full"
                          : "Unavailable"}
                    </span>
                    <Link
                      href={`/adventures/${trip.id}`}
                      className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-keepers-orange"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
