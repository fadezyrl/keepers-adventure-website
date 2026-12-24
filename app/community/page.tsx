import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import MediaImage from "@/components/ui/MediaImage";
import { PublicGalleryStrip } from "@/components/gallery/PublicGalleryStrip";
import { buildMetadata } from "@/lib/site";
import { getPublicGallery } from "@/lib/api";
import { getWebsiteContent } from "@/lib/website-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getWebsiteContent();
  return buildMetadata({
    title: seo.pages.community?.title || "Community",
    description:
      seo.pages.community?.description ||
      "The Keepers community — Rangers, Pre-Rangers, and members united by responsible adventure.",
    path: "/community",
    image: seo.ogImageUrl,
  });
}

export default async function CommunityPage(): Promise<React.ReactElement> {
  const [{ community, navigation }, galleryRes] = await Promise.all([
    getWebsiteContent(),
    getPublicGallery(12),
  ]);
  const gallery = galleryRes.data?.items || [];

  return (
    <div className="pt-28 md:pt-32">
      <div className="section-pad pb-16">
        <SectionHeading eyebrow={community.pageEyebrow} title={community.headline} />
        <p
          className="mt-8 max-w-2xl text-lg leading-relaxed text-keepers-greige"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          {community.pageIntro}
        </p>
      </div>

      <div className="relative min-h-[50vh] overflow-hidden" data-reveal="media">
        <MediaImage
          src={community.imageUrl}
          alt={community.imageAlt}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-keepers-black/55" />
        <div className="section-pad relative z-10 flex min-h-[50vh] items-end pb-12">
          <p className="max-w-xl font-display text-3xl text-keepers-ivory md:text-5xl">
            {community.privacyNote}
          </p>
        </div>
      </div>

      <div className="section-pad grid gap-10 py-20 md:grid-cols-3">
        {community.roles.map((item, index) => (
          <div
            key={`${item.title}-${index}`}
            className="border-t border-keepers-orange pt-6"
            data-reveal="rise"
            style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
          >
            <h2 className="font-display text-3xl text-keepers-ivory">
              {item.title}
            </h2>
            <p className="mt-4 leading-relaxed text-keepers-greige">
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <div className="section-pad pb-16">
        <h2 className="font-display text-4xl text-keepers-ivory">
          {community.galleryHeadline}
        </h2>
        <div className="mt-8">
          {galleryRes.error ? (
            <p className="text-keepers-greige">{community.galleryUnavailable}</p>
          ) : (
            <PublicGalleryStrip
              items={gallery}
              emptyMessage={community.galleryEmpty}
            />
          )}
        </div>
      </div>

      <div className="section-pad pb-24">
        <div
          className="grid gap-8 overflow-hidden border border-[var(--keepers-line)] lg:grid-cols-2"
          data-reveal="rise"
        >
          <div className="relative min-h-[280px]">
            <MediaImage
              src={community.appImageUrl}
              alt={community.appImageAlt}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <h2 className="font-display text-4xl text-keepers-ivory">
              {community.appHeadline}
            </h2>
            <p className="mt-4 text-keepers-greige leading-relaxed">
              {community.appBody}
            </p>
            <div className="mt-8">
              <Button href={navigation.ctaHref}>{navigation.ctaLabel}</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
