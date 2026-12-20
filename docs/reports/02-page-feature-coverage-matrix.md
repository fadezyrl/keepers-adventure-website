# 2. Page and Feature Coverage Matrix

| Page / Feature | Implemented | Tested locally (build) | Verified vs backend | Notes |
|----------------|-------------|------------------------|---------------------|-------|
| Home — Hero | Yes | Build OK | N/A (static media) | Client video `hero-reel.mp4` + poster |
| Home — Philosophy | Yes | Build OK | N/A | Vision copy only |
| Home — Upcoming Adventures | Yes | Build OK | Not verified | Empty/error states if API down |
| Home — Community | Yes | Build OK | N/A | No private member data |
| Home — Experience | Yes | Build OK | N/A | App capabilities only (honest) |
| Home — Academy | Yes | Build OK | Not verified | Published manuals teaser |
| Home — Garage | Yes | Build OK | N/A | Culture page; no invented builds |
| Home — Sponsors | Yes | Build OK | Not verified | Active sponsors only |
| Home — Final CTA | Yes | Build OK | N/A | No fake store links |
| Footer | Yes | Build OK | N/A | Verified emails + Instagram |
| `/adventures` + filters | Yes | Build OK | Not verified | Dynamic route |
| `/adventures/[id]` | Yes | Build OK | Not verified | No web registration submit |
| `/community` | Yes | Build OK | N/A | Public culture only |
| `/academy` | Yes | Build OK | Not verified | |
| `/garage` | Yes | Build OK | N/A | |
| `/sponsors` | Yes | Build OK | Not verified | |
| `/about` | Yes | Build OK | N/A | Vision 2030 sourcing |
| `/contact` + membership anchor | Yes | Build OK | N/A | mailto draft; no fake send |
| `/privacy` | Yes | Build OK | Not verified | API + portal fallback |
| `/terms` | Yes | Build OK | Not verified | API + fallback |
| `/sitemap.xml` | Yes | Build OK | Partial | Adventures omitted if API down |
| `/robots.txt` | Yes | Build OK | N/A | |
| Become a Keeper CTA | Yes | Build OK | N/A | → `/contact#membership` |
| App store download buttons | Deferred | — | — | **Requires client store URLs** |
| In-browser trip registration | Not built | — | — | Requires approved member JWT; app is source of truth |
