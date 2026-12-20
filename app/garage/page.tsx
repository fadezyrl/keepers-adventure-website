import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/data/site-copy";
import { CTA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Garage",
  description:
    "Celebrate vehicle culture — the builds that carry Keepers into unexplored terrain.",
};

export default function GaragePage(): React.ReactElement {
  return (
    <div className="pt-28 md:pt-32">
      <div className="section-pad pb-12">
        <SectionHeading eyebrow="Garage" title={homeCopy.garage.headline} />
        <p
          className="mt-8 max-w-2xl text-lg leading-relaxed text-keepers-greige"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          {homeCopy.garage.body}
        </p>
      </div>

      <div className="relative min-h-[60vh] overflow-hidden" data-reveal="media">
        <Image
          src="/media/vehicles/primary.jpg"
          alt="Keepers vehicle culture"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-keepers-black via-transparent to-keepers-black/40" />
      </div>

      <div className="section-pad grid gap-10 py-20 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl text-keepers-ivory">
            Digital garage profiles
          </h2>
          <p className="mt-4 leading-relaxed text-keepers-greige">
            Approved members maintain vehicle profiles in the Keepers App —
            make, model, imagery, and readiness details used when joining
            adventures. This public page celebrates the culture without
            inventing private build specifications.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src="/media/gallery/logo-on-vehicle.jpg"
            alt="Keepers branding on expedition vehicle"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 45vw"
          />
        </div>
      </div>

      <div className="section-pad pb-24">
        <Button href={CTA.becomeKeeper.href}>Become a Keeper</Button>
      </div>
    </div>
  );
}
