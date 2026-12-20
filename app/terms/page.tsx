import type { Metadata } from "next";
import { TERMS_FALLBACK } from "@/data/legal-copy";
import { getPublicDocument } from "@/lib/api";
import { CONTACTS, buildMetadata } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Terms & Conditions for Keepers Adventures membership, adventures, and club services.",
  path: "/terms",
});

const renderBlocks = (content: string): React.ReactElement[] =>
  content
    .split(/\n## /)
    .filter(Boolean)
    .map((block, index) => {
      const [rawTitle, ...rest] = block.split("\n");
      const title = rawTitle.replace(/^#+\s*/, "").trim();
      const body = rest.join("\n").trim();
      return (
        <section key={`${title}-${index}`} className="mt-10">
          <h2 className="font-display text-2xl text-keepers-ivory md:text-3xl">
            {title}
          </h2>
          <p className="mt-4 whitespace-pre-line leading-relaxed text-keepers-greige">
            {body}
          </p>
        </section>
      );
    });

export default async function TermsPage(): Promise<React.ReactElement> {
  const { data } = await getPublicDocument("terms");
  const title = data?.title || TERMS_FALLBACK.title;
  const updated = data?.updatedAt
    ? new Date(data.updatedAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : TERMS_FALLBACK.updated;
  const content = data?.content?.trim() || TERMS_FALLBACK.content;

  return (
    <article className="section-pad mx-auto max-w-3xl py-28 md:py-32">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-4 font-display text-5xl text-keepers-ivory">{title}</h1>
      {updated ? (
        <p className="mt-4 text-sm text-keepers-stone">Last updated: {updated}</p>
      ) : null}
      <div className="mt-10 border-t border-[var(--keepers-line)] pt-2">
        {renderBlocks(content)}
      </div>
      <p className="mt-14 text-sm text-keepers-stone">
        Questions:{" "}
        <a
          href={`mailto:${CONTACTS.helloEmail}`}
          className="text-keepers-ivory underline underline-offset-4"
        >
          {CONTACTS.helloEmail}
        </a>
      </p>
    </article>
  );
}
