import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { PRIVACY_FALLBACK } from "@/data/legal-copy";
import { getPublicDocument } from "@/lib/api";
import { resolveLegalDocument } from "@/lib/legal";
import { buildMetadata } from "@/lib/site";
import { getWebsiteContent } from "@/lib/website-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getWebsiteContent();
  return buildMetadata({
    title: seo.pages.privacy?.title || "Privacy Policy",
    description:
      seo.pages.privacy?.description ||
      "Privacy Policy for the Keepers Adventures mobile app and membership services.",
    path: "/privacy",
    image: seo.ogImageUrl,
    siteName: seo.siteName,
  });
}

export default async function PrivacyPage(): Promise<React.ReactElement> {
  const [{ data }, { legal, contact }] = await Promise.all([
    getPublicDocument("privacy"),
    getWebsiteContent(),
  ]);
  const document = resolveLegalDocument("privacy", data, PRIVACY_FALLBACK);

  return (
    <LegalDocument
      slug="privacy"
      title={document.title}
      updated={document.updated}
      sections={document.sections}
      contactLabel={legal.privacyContactLabel}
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
