import Image from "next/image";
import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/data/site-copy";
import type { PublicAdventure } from "@/lib/types";

type UpcomingAdventuresProps = {
  adventures: PublicAdventure[];
  error: string | null;
};

const formatDate = (value: string | null): string => {
  if (!value) return "Date TBA";
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(new Date(`${value}T12:00:00`));
  } catch {
    return value;
  }
};

const availabilityLabel = (
  value: PublicAdventure["registrationAvailability"],
): string => {
  if (value === "open") return "Registration open";
  if (value === "full") return "Full";
  return "Unavailable";
};

export const UpcomingAdventures = ({
  adventures,
  error,
}: UpcomingAdventuresProps): React.ReactElement => (
  <section className="bg-keepers-black section-band">
    <div className="section-pad">
      <div className="flex flex-col gap-8 border-b border-[var(--keepers-line)] pb-10 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Adventures"
          title={homeCopy.adventures.headline}
        />
        <Link
          href="/adventures"
          data-reveal="fade"
          className="shrink-0 text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-keepers-orange transition-colors hover:text-keepers-orange-soft"
        >
          View all
        </Link>
      </div>

      {error ? (
        <div className="mt-12">
          <EmptyState
            title="Adventures temporarily unavailable"
            message="We could not reach the Keepers API. Published adventures will appear here when the connection is restored."
          />
        </div>
      ) : adventures.length === 0 ? (
        <div className="mt-12">
          <EmptyState
            title="No published adventures yet"
            message={homeCopy.adventures.empty}
          />
        </div>
      ) : (
        <div className="adventure-rail mt-12">
          {adventures.map((trip, index) => (
            <article
              key={trip.id}
              data-reveal="rise"
              style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
              className={`group relative overflow-hidden bg-keepers-charcoal ${
                index % 2 === 0 ? "min-h-[460px]" : "min-h-[400px] md:mt-10"
              }`}
            >
              <div className="absolute inset-0">
                <Image
                  src={
                    trip.coverImage ||
                    `/media/trips/${["liwa", "hatta", "jebel", "empty-quarter", "fossil", "night-drive"][index % 6]}.jpg`
                  }
                  alt=""
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                  sizes="(max-width: 900px) 82vw, 38vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-keepers-black via-keepers-black/50 to-transparent" />
              </div>
              <div className="relative z-10 flex h-full min-h-[400px] flex-col justify-end p-6 md:p-8">
                <div className="mb-4 h-px w-12 bg-keepers-orange" />
                <p className="eyebrow text-keepers-sand">
                  {formatDate(trip.date)}
                  {trip.difficulty ? ` · ${trip.difficulty}` : ""}
                </p>
                <h3 className="mt-3 font-display text-3xl text-keepers-ivory md:text-[2.35rem]">
                  {trip.title}
                </h3>
                <p className="mt-2 text-keepers-greige">
                  {trip.locationLabel || trip.destination || "Location TBA"}
                </p>
                {trip.description ? (
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-keepers-stone">
                    {trip.description}
                  </p>
                ) : null}
                <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="text-xs tracking-[0.12em] uppercase text-keepers-greige">
                    {availabilityLabel(trip.registrationAvailability)}
                  </span>
                  <Link
                    href={`/adventures/${trip.id}`}
                    className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-keepers-orange"
                  >
                    View adventure
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  </section>
);
