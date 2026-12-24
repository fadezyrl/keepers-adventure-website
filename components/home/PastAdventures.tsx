import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import MediaImage from "@/components/ui/MediaImage";
import {
  formatLongDate,
  getAdventureCoverSrc,
  getAdventureLocation,
} from "@/lib/adventures";
import { getWebsiteContent } from "@/lib/website-content";
import type { PublicAdventure, WebsiteAdventuresContent, WebsitePastContent } from "@/lib/types";

type PastAdventuresProps = {
  adventures: PublicAdventure[];
  error: string | null;
};

type ShowcaseItem = {
  id: string;
  title: string;
  location: string;
  dateLabel: string;
  description: string;
  coverSrc: string;
  coverAlt: string;
  href: string | null;
  isPlaceholder: boolean;
};

const toShowcaseItem = (
  adventure: PublicAdventure,
  index: number,
  past: WebsitePastContent,
  adventuresCopy: WebsiteAdventuresContent,
): ShowcaseItem => ({
  id: adventure.id,
  title: adventure.title,
  location: getAdventureLocation(adventure) || adventuresCopy.locationTba,
  dateLabel: formatLongDate(adventure.date) || adventuresCopy.dateTba,
  description: adventure.description?.trim() || past.fallbackDescription,
  coverSrc: getAdventureCoverSrc(adventure, index, adventuresCopy.fallbackCoverUrl),
  coverAlt: adventure.title,
  href: `/adventures/${adventure.id}`,
  isPlaceholder: false,
});

export const PastAdventures = async ({
  adventures,
  error,
}: PastAdventuresProps): Promise<React.ReactElement> => {
  const { past, adventures: adventuresCopy } = await getWebsiteContent();
  const items = adventures.map((adventure, index) =>
    toShowcaseItem(adventure, index, past, adventuresCopy),
  );

  return (
    <section className="surface-light bg-keepers-warm section-band">
      <div className="section-pad">
        <div className="flex flex-col gap-8 border-b border-[var(--keepers-line-warm)] pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <SectionHeading
              tone="light"
              eyebrow={past.eyebrow}
              title={past.headline}
            />
            <p
              className="mt-6 max-w-2xl text-lg leading-relaxed text-keepers-ink-soft"
              data-reveal="rise"
              style={{ ["--reveal-delay" as string]: "120ms" }}
            >
              {past.support}
            </p>
          </div>
        </div>

        {error ? (
          <div className="mt-12">
            <EmptyState
              tone="light"
              title={past.errorTitle}
              message={past.errorMessage}
            />
          </div>
        ) : items.length === 0 ? (
          <div className="mt-12">
            <EmptyState
              tone="light"
              title={past.headline}
              message={past.empty}
            />
          </div>
        ) : (
          <>
            <div className="past-showcase mt-12">
              {items.map((item, index) => {
                const featured = index === 0;
                const tall = index === 1 || index === 3;

                return (
                  <article
                    key={item.id}
                    data-reveal="media"
                    style={{
                      ["--reveal-delay" as string]: `${index * 90}ms`,
                    }}
                    className={`past-showcase-card group relative overflow-hidden bg-keepers-ink ${
                      featured ? "past-showcase-featured" : ""
                    } ${tall ? "past-showcase-tall" : ""}`}
                  >
                    <div className="absolute inset-0">
                      <MediaImage
                        src={item.coverSrc}
                        alt={item.coverAlt}
                        sizes={
                          featured
                            ? "(max-width: 900px) 100vw, 62vw"
                            : "(max-width: 900px) 100vw, 38vw"
                        }
                        className="transition duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-keepers-black via-keepers-black/45 to-transparent" />
                    </div>

                    <div className="relative z-10 flex h-full min-h-[280px] flex-col justify-end p-6 md:p-8">
                      {item.isPlaceholder ? (
                        <p className="mb-3 text-[0.65rem] font-semibold tracking-[0.18em] uppercase text-keepers-orange">
                          Temporary placeholder
                        </p>
                      ) : (
                        <div className="mb-4 h-px w-12 bg-keepers-orange" />
                      )}
                      <p className="eyebrow text-keepers-sand">
                        {item.dateLabel}
                        <span className="mx-2 text-keepers-orange">·</span>
                        {item.location}
                      </p>
                      <h3 className="mt-3 font-display text-3xl text-keepers-ivory md:text-[2.4rem]">
                        {item.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 max-w-xl text-sm leading-relaxed text-keepers-greige">
                        {item.description}
                      </p>
                      {item.href ? (
                        <Link
                          href={item.href}
                          className="mt-6 inline-flex text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-keepers-orange"
                        >
                          {past.viewAdventure}
                        </Link>
                      ) : null}
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
