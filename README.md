# jobs-dashboard

A private dashboard for the jobs found by the job scraper. It reads from
[jobs-analyzer-api](https://github.com/natanbtaques/jobs-analyzer-api), which scores, analyzes and stores every job, and lets me triage them:
see why a job scored what it did, read the AI analysis, and mark it as applied or ignored.

```mermaid
flowchart LR
    B[Browser] -- "password session (cookie)" --> D[jobs-dashboard<br/>Next.js on Vercel]
    D -- "X-API-Key, server side only" --> A[jobs-analyzer-api<br/>FastAPI on AWS Lambda]
    A --> P[(Postgres)]
    S[jobs-scraper-ai] -- "POST /api/analyze/batch" --> A
```

## Screens

| Route | What it shows |
|---|---|
| `/` | Summary cards (approved, applications, AI-analyzed, rejected by reason, this week), then the job list with filters (market, status, minimum score, sort, include rejected) and pagination. Filters live in the URL |
| `/jobs/{id}` | One job: AI analysis, how the score was built (keywords and each bonus or penalty with its reason), description, link to the posting, and the status buttons |
| `/login` | Password form |

## How it is built

- **Next.js 16 App Router**, TypeScript strict, Tailwind. Every page is rendered on the server; the browser never
  calls the API.
- `lib/api.ts` is the only code that talks to the API. It is marked `server-only`, so importing it from a client
  component fails the build and the API key cannot reach the browser.
- Status changes are a Server Action (`app/actions.ts`) that checks the session again, calls
  `PATCH /api/jobs/{id}` and refreshes the page.
- `app/(dashboard)/loading.tsx` covers the first request of the day, when the Lambda and the Neon database wake
  up (about 4 s). `error.tsx` offers a retry if the API does not answer in 15 s.

| Path | Responsibility |
|---|---|
| `app/` | Routes, layouts and Server Actions |
| `components/` | UI pieces: cards, filters, table, badges, score breakdown, status buttons |
| `lib/api.ts` | API client (server only) |
| `lib/session.ts`, `lib/session-token.ts` | Signed session cookie |
| `lib/filters.ts` | URL params ↔ filters, with validation |
| `lib/config.ts` | Environment variables and tunables |
| `proxy.ts` | Redirects to `/login` without a valid session |

## Security

- **Login:** one password (`DASHBOARD_PASSWORD`), compared in constant time. A wrong password waits 1 s before
  answering.
- **Session:** a cookie holding an expiry time signed with HMAC-SHA256 (`SESSION_SECRET`). It is `httpOnly`,
  `secure` in production and `sameSite=lax`, valid for 7 days. Signing out deletes it.
- **Two checks:** `proxy.ts` redirects every request without a valid session, and the dashboard layout and each
  Server Action check the session again, so no route relies on the proxy matcher alone.
- **API key:** read only on the server, from `ANALYZER_API_KEY`.
- Search engines are told not to index the site.

## Environment variables

| Name | Description |
|---|---|
| `ANALYZER_API_URL` | Base URL of jobs-analyzer-api |
| `ANALYZER_API_KEY` | The API's `X-API-Key` |
| `DASHBOARD_PASSWORD` | Password for the login page |
| `SESSION_SECRET` | At least 32 random characters: `openssl rand -base64 32` |

Copy `.env.example` to `.env.local` and fill it in. Never commit `.env.local`.

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Point `ANALYZER_API_URL` at a local API (see the API's README) to avoid touching production data.

### Quality checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deploy (Vercel)

1. Push this folder to its own GitHub repository.
2. In Vercel, import the repository as a new project (framework preset: Next.js).
3. Add the four environment variables for **Production**, then deploy. Variables added later only apply after a
   redeploy.

Vercel's free plan covers this: each page view is one or two calls to the API.
