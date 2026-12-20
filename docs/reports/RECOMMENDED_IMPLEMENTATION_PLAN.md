# Recommended Implementation Plan

**Audit date:** 20 December 2026  
**Principle:** only add controls the client needs to run the public website without a developer. Do not build a general CMS for every hardcoded sentence unless the client asks to change marketing copy often.

This plan is advisory. No implementation was done in this audit.

## Phase 0 — Make the current public site match current source

Owner: developer / deploy. No new CMS.

1. Deploy the current website source so live visitors get Past Adventures, Upcoming Adventures, Join Adventure, and the current legal pages.
2. Deploy the current public API so `scope=upcoming` and `scope=past` are enforced server-side, not only by website date filters.
3. Confirm production website env still points at the production public API.

Until this happens, Admin trip dates cannot produce the intended live Past/Upcoming split.

## Phase 1 — Close the trip controls the adventures pages already depend on

Owner: Admin Portal + API. Website already consumes trip fields.

1. Allow editing date, time, and capacity after create.
2. Let admins set instructions, route summary, and vehicle requirements without a developer.
3. Use MediaPicker for trip cover on the detail page.
4. Allow deleting attached trip media from the trip page.
5. Keep publish / unpublish / complete / cancel / delete as the archive controls.

This is the minimum for the client to manage Upcoming and Past Adventures from Admin.

## Phase 2 — Make already-connected content actually client-editable

1. **Legal pages.** Publish real Terms and Privacy in Admin Documents with a version other than `demo-1.0`, then let the website use that CMS content. Add unpublish if the client must take a policy offline. Until then, local source will keep showing fallbacks.
2. **Sponsors.** No new module needed. After Phase 0/cache work, confirm logo replace and deactivate on a non-production environment.
3. **Academy.** If the client only needs to show/hide Volume 01, publish/unpublish is enough. Add manual editing only if they need to change titles or curriculum without a developer.

## Phase 3 — Website freshness

1. Add a website revalidate route.
2. Point a website-specific invalidation URL at that route after trip, sponsor, academy, and document changes.
3. Keep 60s ISR as backup.

This removes “wait up to a minute / unclear cache” from the client workflow. It does not replace a deploy for hardcoded sections.

## Phase 4 — Only the hardcoded items the client is likely to change

Do these only if the client needs independent marketing control:

1. Hero image, heading, and supporting sentence.
2. Contact emails and Instagram, by wiring the website to `/public/site` and adding Instagram/hello email settings.
3. SEO title/description for Home, About, Contact, Adventures.

Leave Community, Experience, Garage, About essays, and CTA labels in code unless the client asks to rewrite them regularly. Those are brand copy, not operational content.

Do **not** wire Admin Gallery/Carousel to the website unless the client wants those modules to become the website media source. Today they serve the app, not the marketing site.

## Phase 5 — Join / store readiness

1. Publish a working Google Play listing, or set `NEXT_PUBLIC_PLAY_STORE_URL`.
2. Keep iOS listing `6836265968`.
3. Re-test `keepers://trips/:tripId` on a device after the website deploy.
4. Do not claim deferred deep linking; current copy already says it is unavailable.

## Suggested verification after implementation

Use a non-production environment and a disposable test trip/sponsor/document:

1. Create and publish an upcoming trip → appears in Upcoming, Join uses that ID.
2. Unpublish it → disappears.
3. Create a past-dated published trip or mark one completed → appears in Past Adventures.
4. Replace a sponsor logo → homepage and `/sponsors` update.
5. Edit Privacy content with a non-demo version → `/privacy` updates.
6. Confirm draft trips never appear publicly.

## Out of scope unless requested

- Full homepage page-builder
- Public community feed
- Public events calendar
- Public announcements
- Brochure/protocol pages
- Garage member-vehicle gallery

Those Admin modules exist for the app/operations, not because the current public website needs them.
