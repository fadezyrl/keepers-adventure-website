import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import MediaImage from "@/components/ui/MediaImage";
import { buildMetadata } from "@/lib/site";
import { getWebsiteContent } from "@/lib/website-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo, about } = await getWebsiteContent();
  return buildMetadata({
    title: seo.pages.about?.title || "About",
    description: seo.pages.about?.description || about.mission,
    path: "/about",
    image: seo.ogImageUrl,
  });
}

export default async function AboutPage(): Promise<React.ReactElement> {
  const { about, navigation } = await getWebsiteContent();

  return (
    <div className="pt-28 md:pt-32">
      <div className="section-pad pb-16">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />
        <p
          className="mt-8 max-w-2xl text-lg leading-relaxed text-keepers-greige"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          {about.mission}
        </p>
      </div>

      <div className="relative min-h-[55vh] overflow-hidden" data-reveal="media">
        <MediaImage
          src={about.imageUrl}
          alt={about.imageAlt}
          sizes="100vw"
          priority
          className="object-[50%_55%]"
        />
        <div className="absolute inset-0 bg-keepers-black/45" />
      </div>

      <div className="section-pad grid gap-12 py-20 md:grid-cols-2">
        <div data-reveal="rise">
          <p className="eyebrow mb-4">{about.philosophyLabel}</p>
          <p className="font-display text-3xl leading-snug text-keepers-ivory md:text-4xl">
            {about.philosophy}
          </p>
        </div>
        <div data-reveal="rise" style={{ ["--reveal-delay" as string]: "120ms" }}>
          <p className="eyebrow mb-4">{about.regionLabel}</p>
          <p className="text-lg leading-relaxed text-keepers-greige">
            {about.region}
          </p>
          <p className="mt-8 text-sm tracking-[0.14em] uppercase text-keepers-sand">
            {about.closing}
          </p>
          <div className="mt-10">
            <Button href={navigation.ctaHref}>{navigation.ctaLabel}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
