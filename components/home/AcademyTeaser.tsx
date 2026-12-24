import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import MediaImage from "@/components/ui/MediaImage";
import { getWebsiteContent } from "@/lib/website-content";
import type { PublicAcademyManual } from "@/lib/types";

type AcademyTeaserProps = {
  manuals: PublicAcademyManual[];
};

export const AcademyTeaser = async ({
  manuals,
}: AcademyTeaserProps): Promise<React.ReactElement> => {
  const { academy } = await getWebsiteContent();

  return (
    <section className="relative overflow-hidden bg-keepers-black section-band">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-keepers-orange/10 blur-3xl"
      />

      <div className="section-pad grid gap-14 lg:grid-cols-12 lg:items-start">
        <div className="relative order-2 lg:order-1 lg:col-span-6">
          <div
            className="relative aspect-[4/5] overflow-hidden md:aspect-[5/6]"
            data-reveal="media"
          >
            <MediaImage
              src={academy.imageUrl}
              alt={academy.imageAlt}
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </div>
          <div className="absolute -bottom-5 -right-2 hidden max-w-[14rem] border border-[var(--keepers-line)] bg-keepers-charcoal p-5 md:block lg:-right-6">
            <p className="eyebrow text-keepers-sand">{academy.badgeEyebrow}</p>
            <p className="mt-2 font-display text-xl text-keepers-ivory">
              {academy.badgeBody}
            </p>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-8">
          <SectionHeading eyebrow={academy.eyebrow} title={academy.headline} />
          <p
            className="mt-8 text-lg leading-relaxed text-keepers-greige"
            data-reveal="rise"
            style={{ ["--reveal-delay" as string]: "120ms" }}
          >
            {academy.body}
          </p>

          {manuals.length === 0 ? (
            <div className="mt-10">
              <EmptyState title={academy.emptyTitle} message={academy.empty} />
            </div>
          ) : (
            <ul className="mt-12 space-y-0 border-t border-[var(--keepers-line)]">
              {manuals.slice(0, 4).map((manual) => (
                <li
                  key={manual.id}
                  className="border-b border-[var(--keepers-line)] py-5"
                >
                  <p className="eyebrow text-keepers-sand">
                    {manual.volumeLabel || academy.manualFallbackLabel}
                    {manual.lessonCount != null
                      ? ` · ${manual.lessonCount} lessons`
                      : ""}
                  </p>
                  <p className="mt-2 font-display text-2xl text-keepers-ivory md:text-3xl">
                    {manual.title}
                  </p>
                  {manual.subtitle ? (
                    <p className="mt-1 text-sm text-keepers-greige">
                      {manual.subtitle}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          )}

          <Link
            href="/academy"
            className="mt-10 inline-flex text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-keepers-orange"
          >
            {academy.exploreLabel}
          </Link>
        </div>
      </div>
    </section>
  );
};
