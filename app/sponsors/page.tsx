import type { Metadata } from "next";
import Image from "next/image";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/data/site-copy";
import { getPublicSponsors } from "@/lib/api";
import { buildMetadata } from "@/lib/site";
import { getWebsiteContent } from "@/lib/website-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getWebsiteContent();
  return buildMetadata({
    title: seo.pages.sponsors?.title || "Sponsors & Partners",
    description:
      seo.pages.sponsors?.description ||
      "Official Keepers Adventures partners who support responsible exploration.",
    path: "/sponsors",
    image: seo.ogImageUrl,
    siteName: seo.siteName,
  });
}

export default async function SponsorsPage(): Promise<React.ReactElement> {
  const { data, error } = await getPublicSponsors();
  const sponsors = data?.items || [];

  return (
    <div className="pt-28 md:pt-32">
      <div className="section-pad pb-12">
        <SectionHeading
          eyebrow="Partners"
          title={homeCopy.sponsors.headline}
        />
        <p
          className="mt-6 max-w-2xl text-keepers-greige"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          Official approved partners only. Partnerships are managed through the
          Keepers Admin Portal — this page never invents brands or claims.
        </p>
      </div>

      <div className="section-pad pb-24">
        {error ? (
          <EmptyState
            title="Partners unavailable"
            message="Sponsor records could not be loaded from the Keepers API."
          />
        ) : sponsors.length === 0 ? (
          <EmptyState
            title="No partners listed yet"
            message={homeCopy.sponsors.empty}
          />
        ) : (
          <ul className="grid gap-6 md:grid-cols-2">
            {sponsors.map((sponsor) => (
              <li
                key={sponsor.id}
                className="border border-[var(--keepers-line)] bg-keepers-charcoal p-8"
              >
                <div className="flex min-h-[72px] items-center">
                  {sponsor.logo ? (
                    <Image
                      src={sponsor.logo}
                      alt={sponsor.name}
                      width={180}
                      height={72}
                      className="max-h-14 w-auto object-contain"
                    />
                  ) : (
                    <h2 className="font-display text-3xl text-keepers-ivory">
                      {sponsor.name}
                    </h2>
                  )}
                </div>
                {sponsor.logo ? (
                  <h2 className="mt-6 font-display text-2xl text-keepers-ivory">
                    {sponsor.name}
                  </h2>
                ) : null}
                {sponsor.description ? (
                  <p className="mt-3 leading-relaxed text-keepers-greige">
                    {sponsor.description}
                  </p>
                ) : null}
                {sponsor.url ? (
                  <a
                    href={sponsor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-keepers-orange"
                  >
                    Visit partner
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
