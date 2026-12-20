import type { Metadata } from "next";
import Image from "next/image";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { homeCopy } from "@/data/site-copy";
import { getPublicAcademy } from "@/lib/api";
import { buildMetadata } from "@/lib/site";
import { getWebsiteContent } from "@/lib/website-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getWebsiteContent();
  return buildMetadata({
    title: seo.pages.academy?.title || "Keepers Academy",
    description:
      seo.pages.academy?.description ||
      "Learn the terrain with Keepers Academy — structured training for responsible adventure.",
    path: "/academy",
    image: seo.ogImageUrl,
    siteName: seo.siteName,
  });
}

export default async function AcademyPage(): Promise<React.ReactElement> {
  const { data, error } = await getPublicAcademy();
  const manuals = data?.items || [];

  return (
    <div className="pt-28 md:pt-32">
      <div className="section-pad grid gap-12 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <SectionHeading
            eyebrow="Keepers Academy"
            title={homeCopy.academy.headline}
          />
          <p
            className="mt-8 max-w-xl text-lg leading-relaxed text-keepers-greige"
            data-reveal="rise"
            style={{ ["--reveal-delay" as string]: "120ms" }}
          >
            {homeCopy.academy.body}
          </p>
        </div>
        <div
          className="relative aspect-[16/10] overflow-hidden"
          data-reveal="media"
        >
          <Image
            src="/media/events/workshop.jpg"
            alt="Training-focused Keepers atmosphere"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>
      </div>

      <div className="section-pad pb-24">
        {error ? (
          <EmptyState
            title="Academy listing unavailable"
            message="Published manuals will appear when the Keepers API is reachable."
          />
        ) : manuals.length === 0 ? (
          <EmptyState
            title="No published manuals yet"
            message={homeCopy.academy.empty}
          />
        ) : (
          <ul className="divide-y divide-[var(--keepers-line)] border-y border-[var(--keepers-line)]">
            {manuals.map((manual, index) => (
              <li
                key={manual.id}
                className="grid gap-4 py-10 md:grid-cols-[5rem_1fr_auto] md:items-center"
              >
                <span className="font-display text-3xl text-keepers-orange">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="eyebrow text-keepers-sand">
                    {manual.volumeLabel || "Manual"}
                    {manual.lessonCount != null
                      ? ` · ${manual.lessonCount} lessons`
                      : ""}
                  </p>
                  <h2 className="mt-2 font-display text-3xl text-keepers-ivory md:text-4xl">
                    {manual.title}
                  </h2>
                  {manual.subtitle ? (
                    <p className="mt-2 text-keepers-greige">{manual.subtitle}</p>
                  ) : null}
                  {manual.tagline ? (
                    <p className="mt-2 text-sm text-keepers-stone">
                      {manual.tagline}
                    </p>
                  ) : null}
                </div>
                <p className="text-sm text-keepers-stone md:text-right">
                  Lessons & certificates in the Keepers App
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
