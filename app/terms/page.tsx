import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { TERMS_FALLBACK } from "@/data/legal-copy";
import { getPublicDocument } from "@/lib/api";
import { resolveLegalDocument } from "@/lib/legal";
import { CONTACTS, buildMetadata } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Terms & Conditions for Keepers Adventures membership, adventures, and club services.",
  path: "/terms",
});

export default async function TermsPage(): Promise<React.ReactElement> {
  const { data } = await getPublicDocument("terms");
  const document = resolveLegalDocument("terms", data, TERMS_FALLBACK);

  return (
    <LegalDocument
      slug="terms"
      title={document.title}
      updated={document.updated}
      sections={document.sections}
      contactLabel="Questions"
      contactEmail={CONTACTS.helloEmail}
    />
  );
}
