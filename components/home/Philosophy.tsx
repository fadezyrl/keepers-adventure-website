import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/data/site-copy";

export const Philosophy = (): React.ReactElement => (
  <section className="surface-light relative overflow-hidden bg-keepers-warm section-band">
    <div className="section-pad grid items-start gap-14 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5 lg:sticky lg:top-28">
        <SectionHeading
          tone="light"
          eyebrow="Philosophy"
          title={homeCopy.philosophy.headline}
        />
      </div>

      <div className="lg:col-span-6 lg:col-start-7">
        <div
          className="relative mb-12 aspect-[5/6] overflow-hidden md:mb-16 md:-mr-8 lg:mr-0"
          data-reveal="media"
        >
          <Image
            src="/media/gallery/03-hatta.jpg"
            alt="Keepers convoy on rugged terrain"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 42vw"
          />
        </div>

        <div
          className="space-y-7 max-w-xl text-[1.05rem] leading-[1.75] text-keepers-ink-soft md:text-lg"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          {homeCopy.philosophy.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <p
          className="mt-14 border-t border-[var(--keepers-line-warm)] pt-8 font-display text-3xl leading-snug text-keepers-ink md:text-4xl"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "180ms" }}
        >
          Explore. Connect.
          <br />
          Learn. Live.
        </p>
      </div>
    </div>
  </section>
);
