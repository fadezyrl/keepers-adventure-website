import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { formatTime, isJoinableAdventure } from "@/lib/adventures";
import { getPublicAdventure } from "@/lib/api";
import { getWebsiteContent } from "@/lib/website-content";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const { data } = await getPublicAdventure(id);
  if (!data) return { title: "Adventure" };
  return {
    title: data.title,
    description:
      data.description?.slice(0, 160) ||
      `Keepers adventure in ${data.destination || "the region"}`,
  };
}

const formatDate = (value: string | null, fallback: string): string => {
  if (!value) return fallback;
  try {
    return new Intl.DateTimeFormat("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(`${value}T12:00:00`));
  } catch {
    return value;
  }
};

export default async function AdventureDetailPage({
  params,
}: PageProps): Promise<React.ReactElement> {
  const { id } = await params;
  const [{ data: trip, error }, { adventures: copy, navigation }] =
    await Promise.all([getPublicAdventure(id), getWebsiteContent()]);

  if (!trip && !error) notFound();
  if (!trip) {
    return (
      <div className="section-pad py-32">
        <h1 className="font-display text-4xl">{copy.detailUnavailableTitle}</h1>
        <p className="mt-4 text-keepers-greige">{copy.detailUnavailableBody}</p>
        <div className="mt-8">
          <Button href="/adventures" variant="secondary">
            {copy.backToAdventures}
          </Button>
        </div>
      </div>
    );
  }

  const cover =
    trip.coverImage || trip.gallery?.[0]?.url || copy.fallbackCoverUrl;

  return (
    <article>
      <header className="relative min-h-[70svh] overflow-hidden">
        <Image
          src={cover}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-keepers-black via-keepers-black/55 to-keepers-black/30" />
        <div className="section-pad relative z-10 flex min-h-[70svh] flex-col justify-end pb-14 pt-32">
          <p className="eyebrow text-keepers-sand">
            {formatDate(trip.date, copy.dateTba)}
            {formatTime(trip.time) ? ` · ${formatTime(trip.time)}` : ""}
            {trip.difficulty ? ` · ${trip.difficulty}` : ""}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.95] text-keepers-ivory">
            {trip.title}
          </h1>
          <p className="mt-4 text-lg text-keepers-greige">
            {trip.locationLabel || trip.destination || copy.locationTba}
          </p>
        </div>
      </header>

      <div className="section-pad grid gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-10">
          {trip.description ? (
            <section>
              <h2 className="eyebrow mb-4">{copy.aboutHeading}</h2>
              <p className="whitespace-pre-line text-lg leading-relaxed text-keepers-greige">
                {trip.description}
              </p>
            </section>
          ) : null}

          {trip.routeSummary ? (
            <section>
              <h2 className="eyebrow mb-4">{copy.routeHeading}</h2>
              <p className="whitespace-pre-line leading-relaxed text-keepers-greige">
                {trip.routeSummary}
              </p>
            </section>
          ) : null}

          {trip.vehicleRequirements ? (
            <section>
              <h2 className="eyebrow mb-4">{copy.requirementsHeading}</h2>
              <p className="whitespace-pre-line leading-relaxed text-keepers-greige">
                {trip.vehicleRequirements}
              </p>
            </section>
          ) : null}

          {trip.instructions ? (
            <section>
              <h2 className="eyebrow mb-4">{copy.safetyHeading}</h2>
              <p className="whitespace-pre-line leading-relaxed text-keepers-greige">
                {trip.instructions}
              </p>
            </section>
          ) : null}

          {trip.gallery && trip.gallery.length > 0 ? (
            <section>
              <h2 className="eyebrow mb-4">{copy.galleryHeading}</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {trip.gallery.map((item) => (
                  <div key={item.url} className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.url}
                      alt={item.caption || ""}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 30vw"
                    />
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="h-fit border border-[var(--keepers-line)] bg-keepers-charcoal p-6 md:p-8 lg:sticky lg:top-28">
          <p className="eyebrow">
            {isJoinableAdventure(trip) ? copy.registrationEyebrow : copy.archiveEyebrow}
          </p>
          <p className="mt-3 font-display text-3xl text-keepers-ivory">
            {!isJoinableAdventure(trip)
              ? copy.alreadyTakenPlace
              : trip.registrationAvailability === "open"
                ? copy.spacesAvailable
                : trip.registrationAvailability === "full"
                  ? copy.currentlyFull
                  : copy.notOpen}
          </p>
          <ul className="mt-6 space-y-3 text-sm text-keepers-greige">
            {trip.meetingPoint ? (
              <li>
                <span className="text-keepers-stone">Meeting point — </span>
                {trip.meetingPoint}
              </li>
            ) : null}
            {trip.maxParticipants != null ? (
              <li>
                <span className="text-keepers-stone">Capacity — </span>
                {trip.registeredCount}/{trip.maxParticipants} registered
              </li>
            ) : (
              <li>
                <span className="text-keepers-stone">Registered — </span>
                {trip.registeredCount}
              </li>
            )}
            {trip.category ? (
              <li>
                <span className="text-keepers-stone">Category — </span>
                {trip.category}
              </li>
            ) : null}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-keepers-stone">
            {isJoinableAdventure(trip) ? copy.registrationNote : copy.archiveNote}
          </p>
          <div className="mt-8 flex flex-col gap-3">
            {isJoinableAdventure(trip) ? (
              <Button href={`/join/${trip.id}`}>{copy.joinAdventure}</Button>
            ) : null}
            <Button
              href={navigation.ctaHref}
              variant={isJoinableAdventure(trip) ? "secondary" : "primary"}
            >
              {copy.becomeKeeperLabel}
            </Button>
            <Button href="/adventures" variant="secondary">
              {copy.allAdventuresLabel}
            </Button>
          </div>
          <p className="mt-6 text-xs text-keepers-stone">
            <Link href="/contact" className="underline underline-offset-4">
              {copy.contactSupportLabel}
            </Link>{" "}
            {copy.contactSupportNote}
          </p>
        </aside>
      </div>
    </article>
  );
}
