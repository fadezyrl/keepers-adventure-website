# Missing Admin Controls

**Audit date:** 20 December 2026  
**Focus:** controls the client would need to manage the public website independently. This is not a request for a full page builder.

## Fully working controls

None of the website sections meet the strict A definition **and** a completed write verification.

Closest current control:

- **Sponsors.** Admin can create, edit, upload/replace logos, set placement, reorder, activate/deactivate, and delete. Website reads active sponsors. Current partner names were visible on the live and local sponsors page. Write tests were not run.

## Partially working controls

### Trips → Adventures

Admin Trips can create, publish, unpublish, complete, cancel, and delete. Current public trip titles appeared on the website.

Missing for independent website management:

- Date, time, and capacity cannot be edited after create in `TripQuickDrawer` or `/trips/[id]`.
- Create UI does not collect instructions, route summary, vehicle requirements, or difficulty. Difficulty is derived from required driving level.
- Trip detail cover replacement is a pasted URL, not MediaPicker.
- Extra images/videos are attached by URL. There is no media-delete button, although `DELETE /trips/:id/media/:mediaId` exists.
- Production public API currently ignores `scope=upcoming|past`.
- Live website has not been updated to Past/Upcoming/Join.
- Website does not refresh from Admin revalidation; it waits on 60s ISR.

### Legal documents

Admin can edit existing Terms and Privacy text.

Missing:

- No create, delete, or unpublish UI.
- Version is not editable in the UI.
- Current CMS version is `demo-1.0`. Current website source ignores that version and shows local fallbacks.
- Live website still publishes the demo CMS text.
- Saving new copy without a version change would still be ignored by current local legal resolver.

### Academy manuals

Admin can publish/unpublish manuals.

Missing:

- Cannot create manuals or edit titles, lesson content, PDF, or cover from Admin UI.
- Website academy marketing copy and image are hardcoded.
- No public manual detail page.

## API-driven but website-limited

- Academy listing is API-driven; page chrome is not.
- Sitemap adventure URLs are API-driven.
- Join page trip lookup is API-driven; join behaviour is not admin-managed.
- `/public/site`, `/public/gallery`, and `/public/hero-slides` exist and are unused by the website.

## Hardcoded website content

Requires developer + deployment:

- Hero heading, support text, CTAs, hero image
- Philosophy, Community, Experience, Garage, About
- Navigation and footer, including emails and Instagram
- Contact page and mailto form
- SEO titles/descriptions/OG image, except adventure detail titles
- Past Adventures placeholders
- Academy/Sponsors/Adventures headings and empty states
- Join deep link scheme and store URLs
- Local photography used across marketing sections

## Missing functionality

| Gap | Why it matters |
|---|---|
| Website hero cannot be edited | Client cannot change the first impression without a deploy. Admin Carousel does not drive the site. |
| Homepage and page images cannot be replaced from Admin | Community, garage, academy, about, philosophy photos are local files. |
| Past Adventures are only partly manageable | Trips can feed the archive, but date edits, gallery management, and live deployment are incomplete. Empty archive falls back to developer placeholders. |
| Published trips do not update the website immediately | No website revalidate hook. |
| Production API does not split upcoming/past | Live/public API returned the same two trips for every scope. |
| Live site is behind current source | Public visitors do not yet get Past Adventures, Join, or current legal pages. |
| Footer/contact details are hardcoded on the website | Settings/`/public/site` are unused. |
| SEO cannot be managed | No admin fields. |
| Play Store listing 404 | Join fallback for Android is not a working store page. |
| Legal CMS not actually driving current local pages | Demo version is ignored; live still shows demo CMS. |
| Gallery/carousel/events/announcements unused by website | Admin modules exist but do not control public marketing pages. |
| Brochure/protocols/safety briefing unused | Public documents exist without website pages. |

## Unverified functionality

These may work, but this audit did not change records:

- Edit a trip title and see it on the website
- Replace a trip cover or sponsor logo
- Publish a new trip and see it in Upcoming
- Unpublish/cancel/delete a trip and see it disappear
- Mark a trip completed and see it in Past Adventures
- Unpublish an academy manual
- Edit Terms/Privacy and see the public legal page change
- Website update without redeploy, beyond the 60s cache design

## Controls that exist in Admin but do not control the website

- Carousel / hero slides
- Gallery
- Events
- Announcements
- Community moderation
- Categories catalog UI
- Media library upload page, except as a URL source for other modules
- Mobile login hero setting
