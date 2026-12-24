import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { TERMS_FALLBACK } from "@/data/legal-copy";
import { getPublicDocument } from "@/lib/api";
import { resolveLegalDocument } from "@/lib/legal";
import { buildMetadata } from "@/lib/site";
import { getWebsiteContent } from "@/lib/website-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getWebsiteContent();
  return buildMetadata({
    title: seo.pages.terms?.title || "Terms & Conditions",
    description:
      seo.pages.terms?.description ||
      "Terms & Conditions for Keepers Adventures membership, adventures, and club services.",
    path: "/terms",
    image: seo.ogImageUrl,
    siteName: seo.siteName,
  });
}

export default async function TermsPage(): Promise<React.ReactElement> {
  const [{ data }, { legal, contact }] = await Promise.all([
    getPublicDocument("terms"),
    getWebsiteContent(),
  ]);
  const document = resolveLegalDocument("terms", data, TERMS_FALLBACK);

  return (
    <LegalDocument
      slug="terms"
      title={document.title}
      updated={document.updated}
      sections={document.sections}
      contactLabel={legal.termsContactLabel}
      contactEmail={contact.helloEmail}
      eyebrow={legal.eyebrow}
      lastUpdatedLabel={legal.lastUpdatedLabel}
      onThisPageLabel={legal.onThisPageLabel}
      privacyLabel={legal.privacyLabel}
      termsLabel={legal.termsLabel}
      unavailableMessage={legal.unavailableMessage}
    />
  );
}
