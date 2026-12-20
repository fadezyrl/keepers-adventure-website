# 4. Design and Responsive QA Report

## Visual system

| Token | Value | Source |
|-------|-------|--------|
| Black | `#121212` | Mobile + Admin Vision 2030 |
| Charcoal | `#1E1E1E` | Same |
| Orange | `#FF6B00` | Same |
| Ivory / greige / stone | `#F5F5F5` / `#BDBDBD` / `#8A8A8A` | Same |
| Display | Cormorant Garamond | Admin public pages |
| UI sans | Manrope | Admin public pages |
| Logos | `public/brand/*` | Official Keepers pack |

## Composition notes

- Full-bleed cinematic hero (video + image), not split-screen SaaS layout
- Distinct section art direction (editorial philosophy, horizontal adventure rail, numbered experience list, academy split, garage diptych)
- No invented statistics, testimonials, or partner logos
- Reduced-motion: reveal / kenburns animations disabled via `prefers-reduced-motion`

## Responsive

| Viewport | Intent | Status |
|----------|--------|--------|
| Desktop ≥641px | Large type, editorial splits, sticky header | Implemented — **visual QA not browser-tested this session** |
| Mobile ≤640px | Full-bleed media, hamburger nav, touch CTAs | Implemented — **visual QA not browser-tested this session** |

## Accessibility

- Skip link, semantic landmarks, focus-visible styles
- Keyboard-close mobile menu via navigation links
- Alt text on brand and key photography; decorative hero layers labeled carefully

## QA gaps

- Manual device testing (iOS Safari / Android Chrome) **not yet verified**
- Lighthouse run **not yet verified**
- Cross-browser video autoplay behavior **not yet verified**
