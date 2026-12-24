import { Button } from "@/components/ui/Button";
import MediaImage from "@/components/ui/MediaImage";
import { getPublicGallery } from "@/lib/api";
import { getWebsiteContent } from "@/lib/website-content";

export const Community = async (): Promise<React.ReactElement> => {
  const [{ community }, galleryRes] = await Promise.all([
    getWebsiteContent(),
    getPublicGallery(4),
  ]);
  const gallery = galleryRes.data?.items || [];
  const secondary = gallery[0];
  const tertiary = gallery[1];

  return (
    <section className="relative overflow-hidden bg-keepers-charcoal">
      <div className="grid lg:grid-cols-12">
        <div
          className="relative min-h-[58vh] lg:col-span-7 lg:min-h-[88vh]"
          data-reveal="media"
        >
          <MediaImage
            src={community.imageUrl}
            alt={community.imageAlt}
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-keepers-charcoal via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-keepers-charcoal/80" />
        </div>

        <div className="section-pad relative z-10 flex flex-col justify-center py-16 lg:col-span-5 lg:py-24">
          <p className="eyebrow text-keepers-sand" data-reveal="rise">
            {community.eyebrow}
          </p>
          <h2
            className="mt-5 font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.95] text-keepers-ivory whitespace-pre-line"
            data-reveal="rise"
            style={{ ["--reveal-delay" as string]: "80ms" }}
          >
            {community.headline}
          </h2>
          <p
            className="mt-8 max-w-md text-lg leading-relaxed text-keepers-greige"
            data-reveal="rise"
            style={{ ["--reveal-delay" as string]: "160ms" }}
          >
            {community.body}
          </p>
          <div
            className="mt-10"
            data-reveal="rise"
            style={{ ["--reveal-delay" as string]: "240ms" }}
          >
            <Button href={community.ctaHref} variant="secondary">
              {community.ctaLabel}
            </Button>
          </div>
        </div>
      </div>

      <div className="section-pad grid gap-4 pb-16 pt-2 sm:grid-cols-12 sm:gap-5 md:pb-20">
        <figure
          className="relative aspect-[16/10] overflow-hidden sm:col-span-7"
          data-reveal="media"
        >
          <MediaImage
            src={secondary?.image || community.collageImage1Url}
            alt={secondary?.caption || community.collageImage1Alt}
            sizes="(max-width: 640px) 100vw, 58vw"
          />
        </figure>
        <figure
          className="relative aspect-[4/5] overflow-hidden sm:col-span-5 sm:mt-12"
          data-reveal="media"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          <MediaImage
            src={tertiary?.image || community.collageImage2Url}
            alt={tertiary?.caption || community.collageImage2Alt}
            sizes="(max-width: 640px) 100vw, 40vw"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-keepers-black to-transparent p-5 md:p-7">
            <p className="eyebrow text-keepers-sand">{community.collageEyebrow}</p>
            <p className="mt-2 font-display text-2xl text-keepers-ivory md:text-3xl">
              {community.collageHeadline}
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};
