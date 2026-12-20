import { Button } from "@/components/ui/Button";
import { HeroMedia } from "@/components/home/HeroMedia";
import { getPublicHeroSlides } from "@/lib/api";
import { getWebsiteContent } from "@/lib/website-content";

export const Hero = async (): Promise<React.ReactElement> => {
  const [content, slidesRes] = await Promise.all([
    getWebsiteContent(),
    getPublicHeroSlides(),
  ]);
  const hero = content.hero;
  const slides = slidesRes.data?.items || [];

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-keepers-black">
      <div className="absolute inset-0">
        <HeroMedia
          imageUrl={hero.imageUrl}
          videoUrl={hero.videoUrl}
          imageAlt={hero.imageAlt}
          slides={slides}
          useCarousel={hero.useCarousel}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-keepers-black/75 via-keepers-black/35 to-keepers-black/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-keepers-black via-keepers-black/35 to-keepers-black/25" />
      </div>

      <div className="section-pad relative z-10 flex min-h-[100svh] flex-col justify-end pb-12 pt-28 md:pb-28 md:pt-40">
        <div className="max-w-5xl border-l border-keepers-orange pl-4 md:pl-8">
          <p className="eyebrow reveal text-keepers-sand">{hero.eyebrow}</p>
          <h1 className="reveal reveal-delay-1 mt-4 font-display text-[clamp(2.75rem,12vw,7.75rem)] leading-[0.9] tracking-[-0.03em] text-keepers-ivory md:mt-5">
            {hero.headlineLine1}
            <br />
            <span className="text-keepers-warm">{hero.headlineLine2}</span>
          </h1>
        </div>
        <p className="reveal reveal-delay-2 mt-6 max-w-lg text-[0.95rem] leading-relaxed text-keepers-greige md:ml-8 md:mt-8 md:text-lg">
          {hero.support}
        </p>
        <div className="reveal reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center md:ml-8 md:mt-10">
          <Button href={hero.primaryCtaHref} className="w-full sm:w-auto">
            {hero.primaryCtaLabel}
          </Button>
          <Button
            href={hero.secondaryCtaHref}
            variant="secondary"
            className="w-full sm:w-auto"
          >
            {hero.secondaryCtaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
};
