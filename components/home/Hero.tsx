import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { homeCopy } from "@/data/site-copy";
import { CTA } from "@/lib/site";

export const Hero = (): React.ReactElement => (
  <section className="relative min-h-[100svh] overflow-hidden bg-keepers-black">
    <div className="absolute inset-0">
      <Image
        src="/media/heroes/home.jpg"
        alt="Keepers Adventures vehicles at sunset in the desert"
        fill
        priority
        className="hero-kenburns object-cover object-[50%_58%]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-keepers-black/75 via-keepers-black/35 to-keepers-black/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-keepers-black via-keepers-black/35 to-keepers-black/25" />
    </div>

    <div className="section-pad relative z-10 flex min-h-[100svh] flex-col justify-end pb-12 pt-28 md:pb-28 md:pt-40">
      <div className="max-w-5xl border-l border-keepers-orange pl-4 md:pl-8">
        <p className="eyebrow reveal text-keepers-sand">Keepers Adventures</p>
        <h1 className="reveal reveal-delay-1 mt-4 font-display text-[clamp(2.75rem,12vw,7.75rem)] leading-[0.9] tracking-[-0.03em] text-keepers-ivory md:mt-5">
          {homeCopy.hero.headline[0]}
          <br />
          <span className="text-keepers-warm">{homeCopy.hero.headline[1]}</span>
        </h1>
      </div>
      <p className="reveal reveal-delay-2 mt-6 max-w-lg text-[0.95rem] leading-relaxed text-keepers-greige md:ml-8 md:mt-8 md:text-lg">
        {homeCopy.hero.support}
      </p>
      <div className="reveal reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center md:ml-8 md:mt-10">
        <Button href={CTA.exploreAdventures.href} className="w-full sm:w-auto">
          {homeCopy.hero.primaryCta}
        </Button>
        <Button
          href={CTA.becomeKeeper.href}
          variant="secondary"
          className="w-full sm:w-auto"
        >
          {homeCopy.hero.secondaryCta}
        </Button>
      </div>
    </div>
  </section>
);
