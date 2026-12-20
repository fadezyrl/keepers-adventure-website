import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutCopy } from "@/data/site-copy";
import { CTA, SITE_CLOSING, buildMetadata } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: aboutCopy.mission,
  path: "/about",
});

export default function AboutPage(): React.ReactElement {
  return (
    <div className="pt-28 md:pt-32">
      <div className="section-pad pb-16">
        <SectionHeading
          eyebrow="About Keepers"
          title={"NOT JUST OFF-ROAD.\nA WAY OF LIFE."}
        />
        <p
          className="mt-8 max-w-2xl text-lg leading-relaxed text-keepers-greige"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          {aboutCopy.mission}
        </p>
      </div>

      <div className="relative min-h-[55vh] overflow-hidden" data-reveal="media">
        <Image
          src="/media/heroes/about.jpg"
          alt="Keepers Adventures community announcement"
          fill
          className="object-cover object-[50%_55%]"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-keepers-black/45" />
      </div>

      <div className="section-pad grid gap-12 py-20 md:grid-cols-2">
        <div data-reveal="rise">
          <p className="eyebrow mb-4">Philosophy</p>
          <p className="font-display text-3xl leading-snug text-keepers-ivory md:text-4xl">
            {aboutCopy.philosophy}
          </p>
        </div>
        <div data-reveal="rise" style={{ ["--reveal-delay" as string]: "120ms" }}>
          <p className="eyebrow mb-4">Region</p>
          <p className="text-lg leading-relaxed text-keepers-greige">
            {aboutCopy.region}
          </p>
          <p className="mt-8 text-sm tracking-[0.14em] uppercase text-keepers-sand">
            {SITE_CLOSING}
          </p>
          <div className="mt-10">
            <Button href={CTA.becomeKeeper.href}>Become a Keeper</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
