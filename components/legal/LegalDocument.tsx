import Link from "next/link";
import type { LegalSection, LegalSlug } from "@/lib/legal";

const EMAIL_SPLIT = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
const EMAIL_MATCH = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const renderLinkedText = (text: string): React.ReactNode[] => {
  const parts = text.split(EMAIL_SPLIT);
  return parts.map((part, index) => {
    if (!EMAIL_MATCH.test(part)) {
      return <span key={`${part}-${index}`}>{part}</span>;
    }
    return (
      <a
        key={`${part}-${index}`}
        href={`mailto:${part}`}
        className="text-keepers-ivory underline underline-offset-4 hover:text-keepers-orange"
      >
        {part}
      </a>
    );
  });
};

const renderBody = (body: string): React.ReactElement => {
  const paragraphs = body.split(/\n{2,}/).filter((paragraph) => paragraph.trim());

  return (
    <div className="mt-4 space-y-4">
      {paragraphs.map((paragraph, index) => (
        <p
          key={`${paragraph.slice(0, 24)}-${index}`}
          className="whitespace-pre-line leading-relaxed text-keepers-greige"
        >
          {renderLinkedText(paragraph.trim())}
        </p>
      ))}
    </div>
  );
};

type LegalDocumentProps = {
  slug: LegalSlug;
  title: string;
  updated: string | null;
  sections: LegalSection[];
  contactLabel: string;
  contactEmail: string;
  eyebrow?: string;
  lastUpdatedLabel?: string;
  onThisPageLabel?: string;
  privacyLabel?: string;
  termsLabel?: string;
  unavailableMessage?: string;
};

export const LegalDocument = ({
  slug,
  title,
  updated,
  sections,
  contactLabel,
  contactEmail,
  eyebrow = "Legal",
  lastUpdatedLabel = "Last updated",
  onThisPageLabel = "On this page",
  privacyLabel = "Privacy Policy",
  termsLabel = "Terms & Conditions",
  unavailableMessage = "This legal document is temporarily unavailable. Please contact",
}: LegalDocumentProps): React.ReactElement => {
  const nav = [
    { slug: "terms" as const, href: "/terms", label: termsLabel },
    { slug: "privacy" as const, href: "/privacy", label: privacyLabel },
  ];

  return (
  <article className="section-pad mx-auto max-w-3xl py-28 md:py-32">
    <header data-reveal="rise">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-4 font-display text-[clamp(2.6rem,7vw,4.5rem)] leading-[0.95] text-keepers-ivory">
        {title}
      </h1>
      {updated ? (
        <p className="mt-4 text-sm text-keepers-stone">
          {lastUpdatedLabel}: {updated}
        </p>
      ) : null}

      <nav aria-label="Legal documents" className="mt-8 flex flex-wrap gap-3">
        {nav.map((item) => {
          const current = item.slug === slug;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                current
                  ? "border-keepers-orange bg-keepers-orange/15 text-keepers-orange"
                  : "border-[var(--keepers-line)] text-keepers-greige hover:border-keepers-orange hover:text-keepers-ivory"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>

    {sections.length > 0 ? (
      <>
        <nav
          aria-label="On this page"
          className="mt-12 border border-[var(--keepers-line)] bg-keepers-charcoal/70 p-6"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "80ms" }}
        >
          <p className="eyebrow mb-4">{onThisPageLabel}</p>
          <ol className="space-y-2">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-sm text-keepers-greige hover:text-keepers-orange"
                >
                  {index + 1}. {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-4 border-t border-[var(--keepers-line)] pt-2">
          {sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-28 mt-10"
              data-reveal="rise"
              style={{
                ["--reveal-delay" as string]: `${Math.min(index, 4) * 40}ms`,
              }}
            >
              <h2 className="font-display text-2xl text-keepers-ivory md:text-3xl">
                {section.heading}
              </h2>
              {renderBody(section.body)}
            </section>
          ))}
        </div>
      </>
    ) : (
      <p className="mt-12 text-keepers-greige">
        {unavailableMessage}{" "}
        <a
          href={`mailto:${contactEmail}`}
          className="text-keepers-ivory underline underline-offset-4"
        >
          {contactEmail}
        </a>
        .
      </p>
    )}

    <p className="mt-14 text-sm text-keepers-stone">
      {contactLabel}:{" "}
      <a
        href={`mailto:${contactEmail}`}
        className="text-keepers-ivory underline underline-offset-4 hover:text-keepers-orange"
      >
        {contactEmail}
      </a>
    </p>
  </article>
  );
};
