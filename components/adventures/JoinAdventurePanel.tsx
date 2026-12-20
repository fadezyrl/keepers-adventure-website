"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/Button";
import { homeCopy } from "@/data/site-copy";
import {
  detectDevicePlatform,
  getAppStoreUrl,
  getPlayStoreUrl,
  getTripDeepLink,
  type DevicePlatform,
} from "@/lib/app-links";

type JoinAdventurePanelProps = {
  tripId: string;
  tripTitle: string;
};

const OPEN_TIMEOUT_MS = 1600;

const subscribePlatform = (): (() => void) => () => undefined;

const getPlatformSnapshot = (): DevicePlatform =>
  detectDevicePlatform(window.navigator.userAgent);

const getPlatformServerSnapshot = (): DevicePlatform => "desktop";

export const JoinAdventurePanel = ({
  tripId,
  tripTitle,
}: JoinAdventurePanelProps): React.ReactElement => {
  const deepLink = useMemo(() => getTripDeepLink(tripId), [tripId]);
  const appStoreUrl = getAppStoreUrl();
  const playStoreUrl = getPlayStoreUrl();
  const platform = useSyncExternalStore(
    subscribePlatform,
    getPlatformSnapshot,
    getPlatformServerSnapshot,
  );
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (platform === "desktop") return;

    let cancelled = false;
    let opened = false;

    const markOpened = (): void => {
      opened = true;
    };

    const onVisibility = (): void => {
      if (document.hidden) markOpened();
    };

    window.addEventListener("pagehide", markOpened);
    document.addEventListener("visibilitychange", onVisibility);

    window.location.href = deepLink;

    const timer = window.setTimeout(() => {
      if (cancelled || opened) return;
      setFallback(true);
      const storeUrl = platform === "ios" ? appStoreUrl : playStoreUrl;
      if (storeUrl) window.location.href = storeUrl;
    }, OPEN_TIMEOUT_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("pagehide", markOpened);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [appStoreUrl, deepLink, platform, playStoreUrl]);

  const storeHref = platform === "android" ? playStoreUrl : appStoreUrl;
  const playStoreNote =
    "The Android listing is not published yet. Open the Keepers App if it is already installed, or use this page again after the Play Store listing is live.";
  const opening = platform !== "desktop" && !fallback;

  return (
    <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
      <div>
        <p className="eyebrow">{homeCopy.join.eyebrow}</p>
        <h1 className="mt-4 font-display text-[clamp(2.6rem,6vw,4.8rem)] leading-[0.95] text-keepers-ivory">
          {homeCopy.join.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-keepers-greige">
          {homeCopy.join.body}
        </p>
        <p className="mt-4 text-keepers-sand">{tripTitle}</p>
        <p className="mt-6 text-sm tracking-[0.12em] uppercase text-keepers-stone">
          {homeCopy.join.tripIdLabel}
          <span className="mt-2 block break-all font-sans text-base tracking-normal text-keepers-ivory normal-case">
            {tripId}
          </span>
        </p>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-keepers-stone">
          {homeCopy.join.deferredUnavailable}
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-keepers-stone">
          {homeCopy.join.authNote}
        </p>
      </div>

      <aside className="border border-[var(--keepers-line)] bg-keepers-charcoal p-6 md:p-8">
        {opening ? (
          <p className="text-sm text-keepers-greige" role="status">
            {homeCopy.join.mobileOpening}
          </p>
        ) : null}

        {fallback ? (
          <p className="text-sm leading-relaxed text-keepers-greige" role="status">
            {homeCopy.join.mobileFallback}
          </p>
        ) : null}

        {platform === "desktop" ? (
          <p className="text-sm leading-relaxed text-keepers-greige">
            {homeCopy.join.desktopBody}
          </p>
        ) : null}

        <div className="mt-8 flex flex-col gap-3">
          <a
            href={deepLink}
            className="inline-flex items-center justify-center bg-keepers-orange px-6 py-3 text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-keepers-black transition-colors hover:bg-keepers-orange-soft"
          >
            {homeCopy.join.openApp}
          </a>

          {platform === "desktop" || platform === "ios" ? (
            <a
              href={appStoreUrl}
              className="inline-flex items-center justify-center border border-keepers-ivory/35 px-6 py-3 text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-keepers-ivory transition-colors hover:border-keepers-orange hover:text-keepers-orange"
              rel="noopener noreferrer"
            >
              {homeCopy.join.appStore}
            </a>
          ) : null}

          {(platform === "desktop" || platform === "android") && playStoreUrl ? (
            <a
              href={playStoreUrl}
              className="inline-flex items-center justify-center border border-keepers-ivory/35 px-6 py-3 text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-keepers-ivory transition-colors hover:border-keepers-orange hover:text-keepers-orange"
              rel="noopener noreferrer"
            >
              {homeCopy.join.playStore}
            </a>
          ) : null}

          {platform === "android" && !playStoreUrl ? (
            <p className="text-sm leading-relaxed text-keepers-stone">
              {playStoreNote}
            </p>
          ) : null}

          {fallback && storeHref ? (
            <a
              href={storeHref}
              className="text-center text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-keepers-orange"
            >
              {platform === "ios"
                ? homeCopy.join.appStore
                : homeCopy.join.playStore}
            </a>
          ) : null}
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <Button href={`/adventures/${tripId}`} variant="secondary">
            {homeCopy.join.viewAdventure}
          </Button>
          <Link
            href="/adventures"
            className="text-center text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-keepers-stone hover:text-keepers-ivory"
          >
            {homeCopy.join.backToAdventures}
          </Link>
        </div>
      </aside>
    </div>
  );
};
