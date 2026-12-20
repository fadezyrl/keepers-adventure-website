import type {
  ApiEnvelope,
  PublicAcademyManual,
  PublicAdventure,
  PublicDocument,
  PublicGalleryItem,
  PublicSiteSettings,
  PublicSponsor,
} from "@/lib/types";

const DEFAULT_API = "http://localhost:4000/api";

const getApiBase = (): string => {
  const raw =
    process.env.KEEPERS_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    DEFAULT_API;
  return raw.replace(/\/$/, "");
};

type FetchResult<T> = {
  data: T | null;
  error: string | null;
};

const fetchPublic = async <T>(
  path: string,
  init?: RequestInit & { revalidate?: number },
): Promise<FetchResult<T>> => {
  const { revalidate = 60, ...rest } = init || {};
  const url = `${getApiBase()}${path.startsWith("/") ? path : `/${path}`}`;

  try {
    const res = await fetch(url, {
      ...rest,
      headers: {
        Accept: "application/json",
        ...(rest.headers || {}),
      },
      next: { revalidate },
    });

    if (!res.ok) {
      return {
        data: null,
        error: `Request failed (${res.status})`,
      };
    }

    const body = (await res.json()) as ApiEnvelope<T>;
    if (!body.success) {
      return {
        data: null,
        error: body.error?.message || "Request failed",
      };
    }

    return { data: body.data, error: null };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unable to reach Keepers API";
    return { data: null, error: message };
  }
};

export const getPublicSite = (): Promise<FetchResult<PublicSiteSettings>> =>
  fetchPublic<PublicSiteSettings>("/public/site");

export const getPublicAdventures = (params?: {
  q?: string;
  difficulty?: string;
  limit?: number;
}): Promise<FetchResult<{ items: PublicAdventure[]; limit: number; offset: number }>> => {
  const search = new URLSearchParams();
  if (params?.q) search.set("q", params.q);
  if (params?.difficulty) search.set("difficulty", params.difficulty);
  if (params?.limit) search.set("limit", String(params.limit));
  const qs = search.toString();
  return fetchPublic(`/public/adventures${qs ? `?${qs}` : ""}`);
};

export const getPublicAdventure = (
  id: string,
): Promise<FetchResult<PublicAdventure>> =>
  fetchPublic(`/public/adventures/${encodeURIComponent(id)}`);

export const getPublicSponsors = (
  placement?: string,
): Promise<FetchResult<{ items: PublicSponsor[] }>> => {
  const qs = placement ? `?placement=${encodeURIComponent(placement)}` : "";
  return fetchPublic(`/public/sponsors${qs}`);
};

export const getPublicGallery = (
  limit = 24,
): Promise<FetchResult<{ items: PublicGalleryItem[] }>> =>
  fetchPublic(`/public/gallery?limit=${limit}`);

export const getPublicAcademy = (): Promise<
  FetchResult<{ items: PublicAcademyManual[] }>
> => fetchPublic("/public/academy");

export const getPublicDocument = (
  slug: string,
): Promise<FetchResult<PublicDocument>> =>
  fetchPublic(`/public/documents/${encodeURIComponent(slug)}`);

/** Aliases used by older scaffold modules */
export const getAdventures = getPublicAdventures;
export const getAdventure = getPublicAdventure;
export const getSponsors = getPublicSponsors;
export const getAcademyManuals = getPublicAcademy;
