# 3. API Integration Report

## New public endpoints (admin-portal backend)

Mounted at `/api/public` in `keepers-admin-portal/backend/src/routes/publicRoutes.js`.

| Method | Path | Auth | Data |
|--------|------|------|------|
| GET | `/public/site` | None | support/contact emails, Instagram |
| GET | `/public/adventures` | None | Published trips (sanitized) |
| GET | `/public/adventures/:id` | None | Published trip + image gallery |
| GET | `/public/sponsors` | None | Active sponsors (`placement` optional) |
| GET | `/public/gallery` | None | Active gallery items |
| GET | `/public/hero-slides` | None | Active hero slides |
| GET | `/public/academy` | None | Published academy manuals (teaser fields) |
| GET | `/public/documents/:slug` | None | `terms`, `privacy`, `brochure`, `protocols`, `safety-briefing` if published |

Rate limit: 90 requests / minute / IP on `/public/*`.

## Sanitization rules

Public adventure DTOs intentionally omit:

- Organizer phone / private contact
- Participant lists
- Registration PII
- Draft / unpublished trips

## Website client

`lib/api.ts` — server-side fetch, `{ data, error }` envelope, `revalidate: 60`.  
Env: `KEEPERS_API_URL` or `NEXT_PUBLIC_API_URL` (must include `/api`).

## CORS

Add the marketing origin to backend `CORS_ORIGINS`, e.g.:

`http://localhost:3001,http://127.0.0.1:3001`

Documented in `backend/.env.example`. Local `.env` may still need a manual update.

## Verification status

| Check | Status |
|-------|--------|
| Endpoints coded + mounted | Implemented |
| Hit against live local API this session | **Not verified** (health timed out) |
| Production deployment | **Not done** |

## Existing APIs reused without change

- `POST /auth/signup` — not wired into the marketing UI (membership via app / contact)
- Member-gated `/content/*`, `/trips/*` — unchanged; still require JWT
