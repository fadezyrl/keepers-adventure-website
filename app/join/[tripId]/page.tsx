import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JoinAdventurePanel } from "@/components/adventures/JoinAdventurePanel";
import { Button } from "@/components/ui/Button";
import { isJoinableAdventure } from "@/lib/adventures";
import { isTripId } from "@/lib/app-links";
import { getPublicAdventure } from "@/lib/api";
import { getWebsiteContent } from "@/lib/website-content";

type PageProps = {
  params: Promise<{ tripId: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { tripId } = await params;
  const [{ data }, { join }] = await Promise.all([
    getPublicAdventure(tripId),
    getWebsiteContent(),
  ]);
  return {
    title: data ? `Join ${data.title}` : join.eyebrow,
    robots: { index: false, follow: false },
  };
}

export default async function JoinAdventurePage({
  params,
}: PageProps): Promise<React.ReactElement> {
  const { tripId } = await params;
  if (!isTripId(tripId)) notFound();

  const [{ data: trip, error }, { join }] = await Promise.all([
    getPublicAdventure(tripId),
    getWebsiteContent(),
  ]);

  if (!trip && !error) notFound();

  if (!trip) {
    return (
      <div className="section-pad py-32">
        <h1 className="font-display text-4xl">{join.missingTitle}</h1>
        <p className="mt-4 max-w-xl text-keepers-greige">{join.missingBody}</p>
        <div className="mt-8">
          <Button href="/adventures" variant="secondary">
            {join.backToAdventures}
          </Button>
        </div>
      </div>
    );
  }

  if (!isJoinableAdventure(trip)) {
    return (
      <div className="section-pad py-32">
        <h1 className="font-display text-4xl">{join.pastTitle}</h1>
        <p className="mt-4 max-w-xl text-keepers-greige">{join.pastBody}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href={`/adventures/${trip.id}`}>{join.viewAdventure}</Button>
          <Button href="/adventures" variant="secondary">
            {join.backToAdventures}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="section-pad py-28 md:py-32">
      <JoinAdventurePanel tripId={trip.id} tripTitle={trip.title} copy={join} />
    </div>
  );
}
