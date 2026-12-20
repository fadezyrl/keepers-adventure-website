import { Button } from "@/components/ui/Button";
import { homeCopy } from "@/data/site-copy";
import { CTA, SITE_CLOSING } from "@/lib/site";

export const FinalCta = (): React.ReactElement => (
  <section className="surface-light relative overflow-hidden bg-keepers-warm section-band">
    <div
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 h-full w-1 bg-keepers-orange"
    />

    <div className="section-pad relative z-10 max-w-5xl">
      <p className="eyebrow" data-reveal="rise">
        Start here
      </p>
      <h2
        className="mt-6 font-display text-[clamp(3rem,8vw,6rem)] leading-[0.9] tracking-[-0.03em] text-keepers-ink"
        data-reveal="rise"
        style={{ ["--reveal-delay" as string]: "80ms" }}
      >
        {homeCopy.final.headline}
      </h2>
      <p
        className="mt-8 max-w-xl text-lg leading-relaxed text-keepers-ink-soft"
        data-reveal="rise"
        style={{ ["--reveal-delay" as string]: "160ms" }}
      >
        {homeCopy.final.body}
      </p>
      <div
        className="mt-12 flex flex-col gap-3 sm:flex-row"
        data-reveal="rise"
        style={{ ["--reveal-delay" as string]: "240ms" }}
      >
        <Button href={CTA.becomeKeeper.href} tone="light">
          {CTA.becomeKeeper.label}
        </Button>
        <Button href={CTA.exploreAdventures.href} variant="secondary" tone="light">
          {CTA.exploreAdventures.label}
        </Button>
      </div>
      <p className="mt-12 text-sm tracking-[0.14em] uppercase text-keepers-muted-warm">
        {SITE_CLOSING}
        <span className="mx-3 text-keepers-orange">·</span>
        App store links will appear when published.
      </p>
    </div>
  </section>
);
