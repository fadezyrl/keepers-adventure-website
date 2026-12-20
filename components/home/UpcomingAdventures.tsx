import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import MediaImage from "@/components/ui/MediaImage";
import { homeCopy } from "@/data/site-copy";
import {
  formatDifficulty,
  formatLongDate,
  formatTime,
  getAdventureCoverSrc,
  getAdventureLocation,
} from "@/lib/adventures";
import type { PublicAdventure } from "@/lib/types";

type UpcomingAdventuresProps = {
  adventures: PublicAdventure[];
  error: string | null;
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
  <section className="bg-keepers-black section-band" id="upcoming-adventures">
    <div className="section-pad">
      <div className="flex flex-col gap-8 border-b border-[var(--keepers-line)] pb-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="Adventures"
            title={homeCopy.adventures.headline}
          />
          <p
            className="mt-6 max-w-2xl text-lg leading-relaxed text-keepers-greige"
            data-reveal="rise"
            style={{ ["--reveal-delay" as string]: "120ms" }}
          >
            {homeCopy.adventures.support}
          </p>
        </div>
        <Link
          href="/adventures"
          data-reveal="fade"
          className="shrink-0 text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-keepers-orange transition-colors hover:text-keepers-orange-soft"
        >
          {homeCopy.adventures.viewAll}
        </Link>
      </div>

      {error ? (
        <div className="mt-12">
          <EmptyState
            title={homeCopy.adventures.errorTitle}
            message={homeCopy.adventures.errorMessage}
          />
        </div>
      ) : adventures.length === 0 ? (
        <div className="mt-12">
          <EmptyState
            title="No upcoming adventures yet"
            message={homeCopy.adventures.empty}
          />
        </div>
      ) : (
        <div className="upcoming-showcase mt-12">
          {adventures.map((trip, index) => {
            const featured = index === 0;
            const dateLabel = formatLongDate(trip.date) || "Date TBA";
            const timeLabel = formatTime(trip.time);
            const difficulty = formatDifficulty(trip.difficulty);

            return (
              <article
                key={trip.id}
                data-reveal="rise"
                style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
                className={`upcoming-card group relative overflow-hidden bg-keepers-charcoal ${
                  featured ? "upcoming-card-featured" : ""
                }`}
              >
                <div className="upcoming-card-media relative min-h-[240px]">
                  <MediaImage
                    src={getAdventureCoverSrc(trip, index)}
                    alt={trip.title}
                    sizes={
                      featured
                        ? "(max-width: 900px) 100vw, 58vw"
                        : "(max-width: 900px) 100vw, 42vw"
                    }
                    className="transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-keepers-black/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-keepers-black/20" />
                </div>

                <div className="flex flex-col justify-between p-6 md:p-8">
                  <div>
                    <p className="eyebrow text-keepers-sand">
                      {dateLabel}
                      {timeLabel ? ` · ${timeLabel}` : ""}
                      {difficulty ? ` · ${difficulty}` : ""}
                    </p>
                    <h3 className="mt-3 font-display text-3xl text-keepers-ivory md:text-[2.35rem]">
                      {trip.title}
                    </h3>
                    <p className="mt-2 text-keepers-greige">
                      {getAdventureLocation(trip) || "Location TBA"}
                    </p>
                    {trip.description ? (
                      <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-keepers-stone">
                        {trip.description}
                      </p>
                    ) : null}
                    <dl className="mt-5 grid gap-2 text-sm text-keepers-greige">
                      {trip.meetingPoint ? (
                        <div>
                          <dt className="sr-only">Meeting point</dt>
                          <dd>Meeting point — {trip.meetingPoint}</dd>
                        </div>
                      ) : null}
                      {trip.category ? (
                        <div>
                          <dt className="sr-only">Category</dt>
                          <dd>Category — {trip.category}</dd>
                        </div>
                      ) : null}
                      {trip.maxParticipants != null ? (
                        <div>
                          <dt className="sr-only">Capacity</dt>
                          <dd>
                            Capacity — {trip.registeredCount}/
                            {trip.maxParticipants}
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                  </div>

                  <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs tracking-[0.12em] uppercase text-keepers-greige">
                      {availabilityLabel(trip.registrationAvailability)}
                    </span>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <Link
                        href={`/adventures/${trip.id}`}
                        className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-keepers-greige transition-colors hover:text-keepers-ivory"
                      >
                        {homeCopy.adventures.viewAdventure}
                      </Link>
                      <Link
                        href={`/join/${trip.id}`}
                        className="inline-flex items-center justify-center bg-keepers-orange px-5 py-3 text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-keepers-black transition-colors hover:bg-keepers-orange-soft"
                      >
                        {homeCopy.adventures.joinAdventure}
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  </section>
);
