import Image from "next/image";
import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";
import { getWebsiteContent } from "@/lib/website-content";
import type { PublicSponsor } from "@/lib/types";

type SponsorsTeaserProps = {
  sponsors: PublicSponsor[];
};

export const SponsorsTeaser = async ({
  sponsors,
}: SponsorsTeaserProps): Promise<React.ReactElement> => {
  const { sponsors: copy } = await getWebsiteContent();

  return (
    <section className="border-y border-[var(--keepers-line)] bg-keepers-charcoal py-20 md:py-24">
      <div className="section-pad">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div data-reveal="rise">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] leading-[0.95] text-keepers-ivory">
              {copy.headline}
            </h2>
          </div>
          <Link
            href="/sponsors"
            data-reveal="fade"
            className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-keepers-orange"
          >
            {copy.viewAllLabel}
          </Link>
        </div>

        {sponsors.length === 0 ? (
          <div className="mt-10">
            <EmptyState title={copy.emptyTitle} message={copy.empty} />
          </div>
        ) : (
          <ul className="mt-12 grid grid-cols-2 border-t border-[var(--keepers-line)] md:grid-cols-4">
            {sponsors.slice(0, 8).map((sponsor) => (
              <li
                key={sponsor.id}
                className="flex min-h-[120px] items-center justify-center border-b border-r border-[var(--keepers-line)] px-5 py-8 last:border-r-0 md:[&:nth-child(4n)]:border-r-0"
              >
                {sponsor.logo ? (
                  <Image
                    src={sponsor.logo}
                    alt={sponsor.name}
                    width={160}
                    height={64}
                    className="max-h-10 w-auto object-contain opacity-85 grayscale transition hover:opacity-100 hover:grayscale-0"
                  />
                ) : (
                  <span className="text-center text-xs tracking-[0.1em] uppercase text-keepers-stone">
                    {sponsor.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
