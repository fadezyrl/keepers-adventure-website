export const APP_SCHEME = "keepers";
export const ANDROID_PACKAGE = "com.keepers.adventures";
export const IOS_BUNDLE_ID = "com.keepers.adventures";
export const IOS_APP_STORE_ID = "6836265968";

const TRIP_ID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const isTripId = (value: string): boolean => TRIP_ID_RE.test(value);

export const getTripDeepLink = (tripId: string): string =>
  `${APP_SCHEME}://trips/${tripId}`;

export const getPlayStoreUrl = (): string | null => {
  const override = process.env.NEXT_PUBLIC_PLAY_STORE_URL?.trim();
  if (override) return override;
  // Default package listing returned HTTP 404 on 20 Dec 2026. Do not publish it.
  return null;
};

export const getAppStoreUrl = (): string => {
  const override = process.env.NEXT_PUBLIC_APP_STORE_URL?.trim();
  if (override) return override;
  return `https://apps.apple.com/app/keepers-adventure/id${IOS_APP_STORE_ID}`;
};

export type DevicePlatform = "ios" | "android" | "desktop";

export const detectDevicePlatform = (userAgent: string): DevicePlatform => {
  if (/iPhone|iPad|iPod/i.test(userAgent)) return "ios";
  if (/Android/i.test(userAgent)) return "android";
  return "desktop";
};
