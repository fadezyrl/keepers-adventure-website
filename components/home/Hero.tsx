import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { homeCopy } from "@/data/site-copy";
import { CTA } from "@/lib/site";

export const Hero = (): React.ReactElement => (
  <section className="relative min-h-[100svh] overflow-hidden bg-keepers-black">
    <div className="absolute inset-0">
      <Image
        src="/media/heroes/home.jpg"
        alt=""
        fill
        priority
        className="object-cover object-[50%_42%]"
        sizes="100vw"
      />
      <video
        className="hero-kenburns absolute inset-0 h-full w-full object-cover object-[50%_42%]"
        autoPlay
        muted
        loop
        playsInline
        poster="/media/heroes/home.jpg"
        aria-label="Keepers Adventures convoy atmosphere"
      >
        <source src="/media/heroes/hero-reel.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-keepers-black/80 via-keepers-black/45 to-keepers-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-keepers-black via-keepers-black/25 to-transparent" />
    </div>

    <div className="section-pad relative z-10 flex min-h-[100svh] flex-col justify-end pb-16 pt-32 md:pb-28 md:pt-40">
      <div className="max-w-5xl border-l border-keepers-orange pl-5 md:pl-8">
        <p className="eyebrow reveal text-keepers-sand">Keepers Adventures</p>
        <h1 className="reveal reveal-delay-1 mt-5 font-display text-[clamp(3.4rem,11vw,7.75rem)] leading-[0.88] tracking-[-0.03em] text-keepers-ivory">
          {homeCopy.hero.headline[0]}
          <br />
          <span className="text-keepers-warm">{homeCopy.hero.headline[1]}</span>
        </h1>
      </div>
      <p className="reveal reveal-delay-2 mt-8 max-w-lg text-base leading-relaxed text-keepers-greige md:ml-8 md:text-lg">
        {homeCopy.hero.support}
      </p>
      <div className="reveal reveal-delay-3 mt-10 flex flex-col gap-3 sm:flex-row sm:items-center md:ml-8">
        <Button href={CTA.exploreAdventures.href}>
          {homeCopy.hero.primaryCta}
        </Button>
        <Button href={CTA.becomeKeeper.href} variant="secondary">
          {homeCopy.hero.secondaryCta}
        </Button>
      </div>
    </div>
  </section>
);
