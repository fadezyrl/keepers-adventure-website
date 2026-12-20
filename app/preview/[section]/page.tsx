import type { Metadata } from "next";
import { getWebsitePreview } from "@/lib/api";

type PageProps = {
  params: Promise<{ section: string }>;
  searchParams: Promise<{ exp?: string; sig?: string }>;
};

export const metadata: Metadata = {
  title: "Preview",
  robots: { index: false, follow: false },
};

export default async function WebsitePreviewPage({
  params,
  searchParams,
}: PageProps): Promise<React.ReactElement> {
  const { section } = await params;
  const { exp, sig } = await searchParams;

  if (!exp || !sig) {
    return (
      <div className="section-pad py-32">
        <h1 className="font-display text-4xl">Preview unavailable</h1>
        <p className="mt-4 text-keepers-greige">
          This preview link is missing a valid token.
        </p>
      </div>
    );
  }

  const result = await getWebsitePreview(section, exp, sig);
  if (!result.data) {
    return (
      <div className="section-pad py-32">
        <h1 className="font-display text-4xl">Preview unavailable</h1>
        <p className="mt-4 text-keepers-greige">
          {result.error || "This preview link is invalid or expired."}
        </p>
      </div>
    );
  }

  return (
    <div className="section-pad py-32">
      <p className="eyebrow">Draft preview</p>
      <h1 className="mt-4 font-display text-4xl capitalize">{result.data.section}</h1>
      <p className="mt-4 max-w-2xl text-keepers-greige">
        This page shows unpublished draft content for administrators. It is not
        indexed and does not change the public website.
      </p>
      <pre className="mt-10 overflow-auto border border-[var(--keepers-line)] bg-keepers-charcoal p-6 text-sm leading-relaxed text-keepers-ivory">
        {JSON.stringify(result.data.content, null, 2)}
      </pre>
    </div>
  );
}
