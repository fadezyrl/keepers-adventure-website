# Website Hardcoded Content Report

**Audit date:** 20 December 2026  
**Meaning:** these items are in website source. Changing them requires a developer and a website deployment. Admin Portal edits will not change them.

Live Vercel currently serves an older build. Hardcoded items below are from current local source unless noted.

## Global chrome

| Item | File | Current source |
|---|---|---|
| Site name, tagline, closing, default description | `lib/site.ts` | Keepers Adventures / Not just off-road... |
| Support and hello emails | `lib/site.ts` `CONTACTS` | `support@keepers.ae`, `hello@keepersadventures.ae` |
| Instagram URL and handle | `lib/site.ts` | `https://www.instagram.com/keepersadventure/`, `@keepersadventure` |
| Primary and footer nav | `lib/site.ts` | Home, Adventures, Community, Academy, About, Garage, Sponsors, Contact |
| Become a Keeper / Explore Adventures | `lib/site.ts` `CTA` | `/contact#membership`, `/adventures` |
| Logo, favicon, apple touch icon | `components/brand/BrandLogo.tsx`, `app/layout.tsx` | `/brand/*` |
| Skip link | `app/layout.tsx` | Skip to content |
| Footer app blurb and copyright | `components/layout/SiteFooter.tsx` | Store listings will be linked here when published / © 2026 |

`GET /api/public/site` can return support email, but no page calls `getPublicSite()`.

## Homepage

| Section | File | Hardcoded content |
|---|---|---|
| Hero image | `components/home/Hero.tsx` | `/media/heroes/home.jpg` |
| Hero eyebrow, headlines, support, CTAs | `data/site-copy.ts` `homeCopy.hero` | NOT JUST OFF-ROAD. / A WAY OF LIFE. |
| Philosophy | `components/home/Philosophy.tsx` | Heading, two body paragraphs, `/media/gallery/03-hatta.jpg` |
| Past Adventures headings and notices | `data/site-copy.ts` `homeCopy.pastAdventures` | Archive copy, placeholder notice, error text |
| Past Adventures placeholder cards | `data/past-adventures.ts` | Four temporary showcase cards and local trip photos |
| Upcoming Adventures headings, empty/error, CTA labels | `data/site-copy.ts` `homeCopy.adventures` | Includes “Join Adventure” label |
| Upcoming availability labels | `components/home/UpcomingAdventures.tsx` | Registration open / Full / Unavailable |
| Community | `components/home/Community.tsx` | Copy, three gallery images, Rangers · Pre-Rangers caption |
| Experience | `components/home/Experience.tsx`, `homeCopy.experience` | Seven capability items |
| Academy teaser chrome | `components/home/AcademyTeaser.tsx` | Workshop image, overlay, Explore Academy |
| Garage teaser | `components/home/GarageTeaser.tsx` | Copy and `/media/vehicles/primary.jpg` |
| Sponsors teaser chrome | `components/home/SponsorsTeaser.tsx` | Eyebrow, headline, All partners, empty state |
| Final CTA | `components/home/FinalCta.tsx` | YOUR NEXT ADVENTURE STARTS HERE and store-coming-soon line |
| Adventure cover fallbacks | `data/media.ts`, `lib/adventures.ts` | Local gallery/trip images if API cover missing |

Hero video `public/media/heroes/hero-reel.mp4` is present and unused.

## Inner pages

| Page | File | Hardcoded content |
|---|---|---|
| Adventures listing | `app/adventures/page.tsx` | Discover heading support, registration sentence, empty states, SEO title/description |
| Adventure filters | `components/adventures/AdventureFilters.tsx` | Search placeholder, difficulty options |
| Adventure detail chrome | `app/adventures/[id]/page.tsx` | Fallback cover `/media/trips/liwa.jpg`, registration/archive labels, Become a Keeper, Contact support |
| Join page | `app/join/[tripId]/page.tsx`, `JoinAdventurePanel.tsx`, `data/site-copy.ts` `homeCopy.join` | All join copy, deferred-link disclaimer |
| Deep link and stores | `lib/app-links.ts` | `keepers://trips/:id`, iOS id `6836265968`, Android package `com.keepers.adventures` |
| Community page | `app/community/page.tsx` | All copy, role cards, two images, SEO |
| Academy page chrome | `app/academy/page.tsx` | Heading, body, workshop image, SEO, “Lessons & certificates in the Keepers App” |
| Garage page | `app/garage/page.tsx` | All copy and two images, SEO |
| Sponsors page chrome | `app/sponsors/page.tsx` | Partners eyebrow, headline, admin-managed disclaimer, SEO |
| About | `app/about/page.tsx` | Title, mission, image, CTA, SEO |
| Contact | `app/contact/page.tsx`, `ContactForm.tsx` | All copy, topics, mailto target |
| Terms / Privacy chrome | `app/terms/page.tsx`, `app/privacy/page.tsx`, `lib/legal.ts`, `components/legal/LegalDocument.tsx` | Forced titles, fallback copy, contact line, related nav |
| Legal fallbacks | `data/legal-copy.ts` | Terms fallback dated 13 November 2026; Privacy fallback dated 5 December 2026 |
| SEO defaults | `lib/site.ts` `buildMetadata` | Canonical/OG/Twitter defaults, OG image `/media/heroes/home.jpg` |
| Sitemap static routes | `app/sitemap.ts` | Static path list |
| Robots | `app/robots.ts` | Allow `/` |

## Hardcoded fallbacks that appear only when API data is missing

- Past Adventures placeholders when the past-trip API returns an empty list
- Local adventure images when a trip has no `coverImage`
- `/media/trips/liwa.jpg` on adventure detail when cover and gallery are empty
- Legal fallbacks when CMS document is missing **or**, in current source, when CMS `version` is `demo-1.0`

## Live-site hardcoded / stale differences

The live homepage adventure block heading is **YOUR NEXT ADVENTURE AWAITS.** That string is not the current local Upcoming Adventures heading. Live also lacks Past Adventures, Join Adventure, and the current legal renderer.

## What is not hardcoded

These visible records currently come from APIs, even though surrounding headings are hardcoded:

- Published trip titles, dates, locations, descriptions, covers
- Sponsor names, logos, descriptions, URLs
- Published academy manual title, subtitle, volume, lesson count, tagline
- Adventure detail body fields when present on the trip record

Those records still need Admin write tests before claiming that future edits will appear without a developer.
