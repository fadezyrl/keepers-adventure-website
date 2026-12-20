import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import MediaImage from "@/components/ui/MediaImage";
import { buildMetadata } from "@/lib/site";
import { getWebsiteContent } from "@/lib/website-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getWebsiteContent();
  return buildMetadata({
    title: seo.pages.garage?.title || "Garage",
    description:
      seo.pages.garage?.description ||
      "Celebrate vehicle culture — the builds that carry Keepers into unexplored terrain.",
    path: "/garage",
    image: seo.ogImageUrl,
  });
}

export default async function GaragePage(): Promise<React.ReactElement> {
  const { garage, navigation } = await getWebsiteContent();

  return (
    <div className="pt-28 md:pt-32">
      <div className="section-pad pb-12">
        <SectionHeading eyebrow="Garage" title={garage.headline} />
        <p
          className="mt-8 max-w-2xl text-lg leading-relaxed text-keepers-greige"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          {garage.body}
        </p>
      </div>

      <div className="relative min-h-[60vh] overflow-hidden" data-reveal="media">
        <MediaImage
          src={garage.imageUrl}
          alt={garage.imageAlt}
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-keepers-black via-transparent to-keepers-black/40" />
      </div>

      <div className="section-pad grid gap-10 py-20 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl text-keepers-ivory">
            Digital garage profiles
          </h2>
          <p className="mt-4 leading-relaxed text-keepers-greige">
            {garage.pageBody}
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden">
          <MediaImage
            src={garage.secondaryImageUrl}
            alt="Keepers branding on expedition vehicle"
            sizes="(max-width: 768px) 100vw, 45vw"
          />
        </div>
      </div>

      <div className="section-pad pb-24">
        <Button href={navigation.ctaHref}>{navigation.ctaLabel}</Button>
      </div>
    </div>
  );
}
