import { Button } from "@/components/ui/Button";
import MediaImage from "@/components/ui/MediaImage";
import { getWebsiteContent } from "@/lib/website-content";

export const GarageTeaser = async (): Promise<React.ReactElement> => {
  const { garage } = await getWebsiteContent();

  return (
    <section className="surface-light overflow-hidden bg-keepers-warm section-band">
      <div className="section-pad grid gap-12 lg:grid-cols-12 lg:gap-8 lg:items-end">
        <div className="lg:col-span-4 lg:pb-8">
          <p className="eyebrow" data-reveal="rise">
            Garage
          </p>
          <h2
            className="mt-5 font-display text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[0.95] text-keepers-ink whitespace-pre-line"
            data-reveal="rise"
            style={{ ["--reveal-delay" as string]: "80ms" }}
          >
            {garage.headline}
          </h2>
          <p
            className="mt-8 max-w-sm text-lg leading-relaxed text-keepers-ink-soft"
            data-reveal="rise"
            style={{ ["--reveal-delay" as string]: "160ms" }}
          >
            {garage.body}
          </p>
          <div
            className="mt-10"
            data-reveal="rise"
            style={{ ["--reveal-delay" as string]: "240ms" }}
          >
            <Button href="/garage" variant="secondary" tone="light">
              Enter the garage
            </Button>
          </div>
        </div>

        <div
          className="relative min-h-[420px] lg:col-span-8 lg:min-h-[620px]"
          data-reveal="media"
        >
          <MediaImage
            src={garage.imageUrl}
            alt={garage.imageAlt}
            sizes="(max-width: 1024px) 100vw, 66vw"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-keepers-ink/55 to-transparent p-6 md:p-8">
            <p className="text-[0.7rem] font-semibold tracking-[0.16em] uppercase text-keepers-warm">
              Vehicle culture
            </p>
            <p className="mt-2 max-w-md font-display text-2xl text-keepers-ivory md:text-3xl">
              The machines that carry the convoy into unexplored ground.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
