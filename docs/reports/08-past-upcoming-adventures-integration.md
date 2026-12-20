# Past & Upcoming Adventures Integration

Date: 20 December 2026  
Scope: Keepers Adventures website, public trip API, and existing mobile deep-link convention.  
Deployment: **not deployed**.

## Files / components changed

### Website (`keepers-adventure-website`)

- `app/page.tsx` — homepage now loads Past Adventures, then Upcoming Adventures.
- `app/adventures/page.tsx` — upcoming list from the API, Join Adventure CTAs, Past Adventures archive.
- `app/adventures/[id]/page.tsx` — Join Adventure for published upcoming trips; archive copy for past trips.
- `app/join/[tripId]/page.tsx` — join / open-app / store fallback route. Trip ID is preserved in the URL.
- `app/sitemap.ts` — includes public past trip detail URLs.
- `components/home/PastAdventures.tsx` — editorial photography showcase.
- `components/home/UpcomingAdventures.tsx` — dynamic upcoming showcase with Join Adventure.
- `components/home/HomeAdventures.tsx` — Suspense loading states for homepage adventure sections.
- `components/adventures/JoinAdventurePanel.tsx` — app open, store fallback, desktop download experience.
- `components/adventures/AdventuresSkeleton.tsx` — loading skeletons.
- `data/past-adventures.ts` — replaceable placeholder layouts, used only when the API returns no past trips.
- `data/site-copy.ts` — Past / Upcoming / Join copy.
- `lib/api.ts` — `scope=upcoming|past` query support; 404 adventure reads treated as missing.
- `lib/adventures.ts` — Dubai-date helpers for upcoming vs past.
- `lib/app-links.ts` — existing `keepers://trips/:tripId` links and verified store URLs.
- `app/globals.css` — editorial past/upcoming layouts.
- `.env.example` — optional store URL overrides.

### Backend (`keepers-admin-portal`)

- `backend/src/services/publicContentService.js` — public list scopes; completed trips readable; calendar dates serialized as `YYYY-MM-DD`.
- `backend/src/routes/publicRoutes.js` — passes `scope` through to the existing public adventures endpoint.

### Mobile app (`keepers`)

- `src/navigation/RootNavigator.tsx` — stash `keepers://trips/:tripId` when the visitor is signed out, then open that trip after sign-in / sign-up.
- `src/notifications/navigationFromPush.ts` — keep a pending trip link until `TripDetails` is mounted.

Admin Portal trip create / publish / status workflows were not changed.

## Backend APIs reused

Existing public routes, no new database:

| Endpoint | Use |
|---|---|
| `GET /api/public/adventures` | Default remains published trips, for compatibility. |
| `GET /api/public/adventures?scope=upcoming` | Published trips whose date is today or later in Asia/Dubai, plus undated published trips. |
| `GET /api/public/adventures?scope=past` | Completed trips, plus published trips whose date is before today. |
| `GET /api/public/adventures/:id` | Published or completed trip detail. Draft, cancelled, and deleted trips stay hidden. |

The website also date-filters API results. That keeps unpublished trips hidden and past-dated published trips out of Upcoming Adventures even before the production API is redeployed with `scope` support.

Newly published upcoming trips appear automatically because the website reads the live public API (`revalidate: 60`). No website code edit is required after Admin publishes a trip.

## How new published trips appear

1. Admin / Ranger publishes a trip in the existing trip workflow (`status = published`).
2. Public API returns that trip only while it remains published.
3. Website Upcoming Adventures requests published upcoming trips and renders name, cover, location, date, description, and other available public fields.
4. Draft, cancelled, deleted, and unpublished trips are excluded by the public API.

At verification time the live database contained two published trips dated 11 Dec 2026 and 13 Dec 2026. Both are past as of 20 Dec 2026, so they appear in Past Adventures. Upcoming Adventures correctly shows the empty state. No upcoming trip was invented or published for this work.

## Deep-link implementation

Inspected native config:

- Scheme already in use: `keepers://`
- Trip route already in use: `keepers://trips/:tripId` (`TripDetails: 'trips/:tripId'`)
- Android package / iOS bundle: `com.keepers.adventures`
- Android manifest currently registers the `keepers` scheme only. App Links are not configured.
- iOS Info.plist registers the `keepers` URL scheme. Associated Domains / Universal Links are not configured.
- No deferred deep-link provider was found.

Website Join flow:

1. Visitor opens `/join/:tripId` from a published upcoming trip.
2. The page preserves the trip ID and attempts `keepers://trips/:tripId`.
3. If the app is installed, the existing native route opens Trip Details.
4. If the visitor is signed out, the app now stashes that trip link and opens it after sign-in or sign-up. This native change needs an app rebuild / store release before production users receive it.
5. If the app is not installed:
   - Android redirects to `https://play.google.com/store/apps/details?id=com.keepers.adventures`
   - iOS redirects to the verified listing `https://apps.apple.com/app/keepers-adventure/id6836265968` (bundle `com.keepers.adventures`)
   - Desktop shows both store options plus Open in Keepers App
6. Deferred deep linking is **not** implemented. After install, the visitor should return to `/join/:tripId` and tap Open in Keepers App. The site does not claim the original trip will open automatically after a fresh install.

## What still requires native / store / domain work

| Item | Status |
|---|---|
| iOS App Store listing | Verified live for bundle `com.keepers.adventures`, ID `6836265968`. |
| Google Play listing for `com.keepers.adventures` | Package ID is known. Public Play URL currently returns 404, so the Android store listing is not published yet. |
| Android App Links | Not configured. Needs Digital Asset Links on the website domain plus `intent-filter` `autoVerify` in the app. |
| iOS Universal Links | Not configured. Needs Associated Domains entitlement plus `apple-app-site-association` on the website domain. |
| Deferred deep linking | Not available. Do not promise post-install trip restore. |
| Production API `scope` + completed-trip public reads | Coded locally. Production `https://keepers-admin-portal.onrender.com/api` still ignores `scope` until the backend is deployed. Website date filters cover the current published set. |
| App pending-trip-after-login | Coded locally. Requires a native app release. |
| Website / API / app production deploy | Not done. Awaiting explicit approval. |

## Tests performed

1. Past Adventures desktop layout on `/` and `/adventures`: real published past trips, cover image, name, location, date, description, View Adventure.
2. Past Adventures mobile layout: sections render; no horizontal overflow at 390px (`scrollWidth === clientWidth`).
3. Upcoming Adventures loads from the real public API. Current published trips are past-dated, so the empty state appears.
4. Production and local public APIs returned only `status = published` trips. Unknown IDs return 404. Local DB currently has no draft / cancelled rows to display.
5. Join Adventure CTA and `/join/:tripId` panel were verified with a temporary local date override, then the override was reverted. The live site again hides Join for past trips.
6. Join page HTML includes `keepers://trips/217ab621-80fd-47df-86bb-369bba19fcd3` and the same trip ID in visible copy.
7. Android user-agent visit to `/join/:tripId` redirected to the Play Store URL; Play currently shows “requested URL was not found”.
8. iOS listing URL resolves (HTTP 200). Desktop join panel shows App Store and Google Play actions.
9. Past trip `/join/:tripId` shows the closed-state message instead of a Join CTA.
10. Invalid join and adventure IDs return HTTP 404.
11. Loading skeletons exist for homepage Past / Upcoming Suspense fallbacks. Empty and API-error states are implemented on both sections.
12. Existing homepage sections and primary navigation remain present. Community route loads. Adventure detail for the past Friday trip loads.
13. Website `eslint` and `tsc --noEmit` passed.

## Remaining limitations

- No published upcoming trip currently exists, so a live Join CTA is not visible until Admin publishes a future trip.
- Production backend has not been redeployed, so `scope=past` does not yet include `completed` trips on the live API.
- Google Play listing is unpublished; Android fallback currently lands on a Play 404.
- App Links, Universal Links, and deferred deep linking still need native + domain association work.
- Signed-out trip restore after login needs the updated mobile app to be released.
- Native sign-in / sign-up screens were not exercised on a device in this session.
- Placeholder Past Adventures cards remain in `data/past-adventures.ts` and appear only when the API returns no past trips.
- Nothing was deployed.
