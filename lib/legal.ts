import type { LegalFallback } from "@/data/legal-copy";
import type { PublicDocument } from "@/lib/types";

export type LegalSlug = "terms" | "privacy";

export type LegalSection = {
  id: string;
  heading: string;
  body: string;
};

export type ResolvedLegalDocument = {
  title: string;
  updated: string | null;
  sections: LegalSection[];
};

const DEMO_VERSION = "demo-1.0";

const DISPLAY_TITLES: Record<LegalSlug, string> = {
  terms: "Terms & Conditions",
  privacy: "Privacy Policy",
};

export const slugifyHeading = (heading: string): string =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "section";

export const parseLegalSections = (content: string): LegalSection[] => {
  const normalized = content.replace(/\r\n/g, "\n").trim();
  if (!normalized) return [];

  const withoutTitle = normalized.replace(/^#\s+[^\n]+\n+/, "");
  const chunks = withoutTitle.split(/\n(?=##\s+)/);
  const usedIds = new Map<string, number>();

  return chunks.flatMap((chunk) => {
    const lines = chunk.trim().split("\n");
    const firstLine = lines[0]?.trim() ?? "";
    if (!firstLine.startsWith("## ")) return [];

    const heading = firstLine.replace(/^##\s+/, "").trim();
    const body = lines.slice(1).join("\n").trim();
    if (!heading || !body) return [];

    const baseId = slugifyHeading(heading);
    const seen = usedIds.get(baseId) ?? 0;
    usedIds.set(baseId, seen + 1);

    return [
      {
        id: seen === 0 ? baseId : `${baseId}-${seen + 1}`,
        heading,
        body,
      },
    ];
  });
};

export const formatLegalDate = (
  value: string | null | undefined,
): string | null => {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const isPublishedLegalDocument = (
  document: PublicDocument | null,
  sections: LegalSection[],
): boolean => {
  if (!document?.content?.trim()) return false;
  if (document.version === DEMO_VERSION) return false;
  return sections.length >= 2;
};

export const resolveLegalDocument = (
  slug: LegalSlug,
  remote: PublicDocument | null,
  fallback: LegalFallback,
): ResolvedLegalDocument => {
  const remoteSections = parseLegalSections(remote?.content ?? "");
  const useRemote = isPublishedLegalDocument(remote, remoteSections);

  return {
    title: DISPLAY_TITLES[slug],
    updated: useRemote
      ? formatLegalDate(remote?.updatedAt) || fallback.updated
      : fallback.updated,
    sections: useRemote ? remoteSections : parseLegalSections(fallback.content),
  };
};
