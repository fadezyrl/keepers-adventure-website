import { SectionHeading } from "@/components/ui/SectionHeading";
import MediaImage from "@/components/ui/MediaImage";
import { getWebsiteContent } from "@/lib/website-content";

export const Philosophy = async (): Promise<React.ReactElement> => {
  const { philosophy } = await getWebsiteContent();

  return (
    <section className="surface-light relative overflow-hidden bg-keepers-warm section-band">
      <div className="section-pad grid items-start gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <SectionHeading
            tone="light"
            eyebrow={philosophy.eyebrow}
            title={philosophy.headline}
          />
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div
            className="relative mb-12 aspect-[5/6] overflow-hidden md:mb-16 md:-mr-8 lg:mr-0"
            data-reveal="media"
          >
            <MediaImage
              src={philosophy.imageUrl}
              alt={philosophy.imageAlt}
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div
            className="space-y-7 max-w-xl text-[1.05rem] leading-[1.75] text-keepers-ink-soft md:text-lg"
            data-reveal="rise"
            style={{ ["--reveal-delay" as string]: "120ms" }}
          >
            {philosophy.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <p
            className="mt-14 whitespace-pre-line border-t border-[var(--keepers-line-warm)] pt-8 font-display text-3xl leading-snug text-keepers-ink md:text-4xl"
            data-reveal="rise"
            style={{ ["--reveal-delay" as string]: "180ms" }}
          >
            {philosophy.closing}
          </p>
        </div>
      </div>
    </section>
  );
};
