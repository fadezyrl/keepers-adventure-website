import { ADVENTURE_FALLBACK_COVERS } from "@/data/media";
import type { MediaAsset } from "@/data/media";
import type { PublicAdventure } from "@/lib/types";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export interface AdventureDateParts {
  day: string;
  month: string;
  year: string;
}

export const getDateParts = (date: string | null): AdventureDateParts | null => {
  if (!date) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(date);
  if (!match) return null;
  const monthIndex = Number(match[2]) - 1;
  if (monthIndex < 0 || monthIndex > 11) return null;
  return {
    year: match[1],
    month: MONTHS[monthIndex].toUpperCase(),
    day: match[3],
  };
};

export const formatLongDate = (date: string | null): string | null => {
  const parts = getDateParts(date);
  if (!parts) return null;
  return `${Number(parts.day)} ${parts.month.charAt(0)}${parts.month
    .slice(1)
    .toLowerCase()} ${parts.year}`;
};

export const formatTime = (time: string | null): string | null => {
  if (!time) return null;
  const match = /^(\d{1,2}):(\d{2})/.exec(time);
  return match ? `${match[1].padStart(2, "0")}:${match[2]}` : time;
};

export const formatDifficulty = (difficulty: string | null): string | null => {
  if (!difficulty) return null;
  const trimmed = difficulty.trim();
  if (!trimmed) return null;
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
};

const hashString = (value: string): number => {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash;
};

export const getFallbackCover = (id: string): MediaAsset =>
  ADVENTURE_FALLBACK_COVERS[hashString(id) % ADVENTURE_FALLBACK_COVERS.length];

export const getAdventureLocation = (
  adventure: PublicAdventure,
): string | null => adventure.locationLabel ?? adventure.destination ?? null;

const TRIP_TIME_ZONE = "Asia/Dubai";

export const getClubToday = (): string =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: TRIP_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

export const isUpcomingAdventure = (adventure: PublicAdventure): boolean => {
  if (adventure.status && adventure.status !== "published") return false;
  if (!adventure.date) return true;
  return adventure.date >= getClubToday();
};

export const isPastAdventure = (adventure: PublicAdventure): boolean =>
  adventure.status === "completed";

const clubClock = (): { date: string; time: string } => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: TRIP_TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(new Date())
      .map((part) => [part.type, part.value]),
  );
  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    time: `${parts.hour}:${parts.minute}`,
  };
};

export const isJoinableAdventure = (adventure: PublicAdventure): boolean => {
  if (adventure.status !== "published" || !isUpcomingAdventure(adventure)) {
    return false;
  }
  if (adventure.registrationAvailability !== "open") return false;
  if (!adventure.date) return true;
  const clock = clubClock();
  if (adventure.date > clock.date) return true;
  if (adventure.date < clock.date) return false;
  const time = adventure.time ? adventure.time.slice(0, 5) : "";
  if (!time) return true;
  return clock.time < time;
};

export const getAdventureCoverSrc = (
  adventure: PublicAdventure,
  index = 0,
  fallbackCoverUrl?: string,
): string => {
  if (adventure.coverImage) return adventure.coverImage;
  if (adventure.gallery?.[0]?.url) return adventure.gallery[0].url;
  return fallbackCoverUrl || getFallbackCover(adventure.id || String(index)).src;
};

export const AVAILABILITY_LABELS = {
  open: "Registration open in the app",
  full: "Fully booked",
  unavailable: "Registration unavailable",
} as const;
