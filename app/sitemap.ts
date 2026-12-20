import type { MetadataRoute } from "next";
import { getPublicAdventures } from "@/lib/api";
import { SITE_URL } from "@/lib/site";

const STATIC_ROUTES = [
  { path: "", priority: 1 },
  { path: "/adventures", priority: 0.9 },
  { path: "/community", priority: 0.8 },
  { path: "/academy", priority: 0.8 },
  { path: "/garage", priority: 0.6 },
  { path: "/sponsors", priority: 0.6 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.7 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    priority: route.priority,
  }));

  const [publishedRes, pastRes] = await Promise.all([
    getPublicAdventures({ limit: 50 }),
    getPublicAdventures({ limit: 50, scope: "past" }),
  ]);
  const adventures = [
    ...(publishedRes.data?.items ?? []),
    ...(pastRes.data?.items ?? []),
  ];
  const seen = new Set<string>();
  const adventureEntries: MetadataRoute.Sitemap = adventures
    .filter((adventure) => {
      if (seen.has(adventure.id)) return false;
      seen.add(adventure.id);
      return true;
    })
    .map((adventure) => ({
      url: `${SITE_URL}/adventures/${adventure.id}`,
      priority: 0.7,
    }));

  return [...staticEntries, ...adventureEntries];
}
