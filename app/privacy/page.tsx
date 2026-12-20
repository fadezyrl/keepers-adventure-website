import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { PRIVACY_FALLBACK } from "@/data/legal-copy";
import { getPublicDocument } from "@/lib/api";
import { resolveLegalDocument } from "@/lib/legal";
import { CONTACTS, buildMetadata } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for the Keepers Adventures mobile app and membership services.",
  path: "/privacy",
});

export default async function PrivacyPage(): Promise<React.ReactElement> {
  const { data } = await getPublicDocument("privacy");
  const document = resolveLegalDocument("privacy", data, PRIVACY_FALLBACK);

  return (
    <LegalDocument
      slug="privacy"
      title={document.title}
      updated={document.updated}
      sections={document.sections}
      contactLabel="Privacy requests"
      contactEmail={CONTACTS.helloEmail}
    />
  );
}
