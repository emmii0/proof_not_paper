# PROOF, NOT PAPER

Show what you can do. Accessible, practical assessment with human-led evidence review.

## Quick start (Windows, macOS or Linux)

Install Node.js 22.16.0 or a newer Node 22 patch and Git. Open this folder in VS Code.
Run `npm install` (first install generates a platform-compatible package-lock.json).
Copy `.env.example` to `.env.local`. For a local demonstration without a database,
set `PNP_DEMO=1`; run `npm run dev` and open http://localhost:3000.
The demo uses synthetic memory data, does not persist after a server restart and is
disabled in production. Never enter real candidate data there.

## Real database / deployment

1. Create a new Supabase project. In SQL Editor execute `supabase/SETUP_DATABASE.sql`.
2. Execute `supabase/VERIFY_DATABASE.sql`: three rows, RLS and service access true,
   anon/auth read false. Data API must be enabled with public schema exposed.
3. Copy the project URL and a NEW secret API key to `.env.local`:
   `SUPABASE_URL`, `SUPABASE_SECRET_KEY`; set `PNP_DEMO=0`.
4. Run `npm run doctor`, which tests the database with synthetic rows and deletes them.
5. Run `npm run selfcheck`, `npm run dev`, and test the complete workflow.
6. Run `npm run build` and `npm run start` to test production locally.
   The production cookie is Secure; use localhost, which modern browsers treat as trusted.
7. Commit source AND generated package-lock.json to GitHub, never .env.local.
8. Import repo into Netlify, Next.js framework, build `npm run build`, publish `.next`.
   Set SUPABASE_URL and SUPABASE_SECRET_KEY through Netlify environment variables,
   available at build and function runtime. Optionally PNP_PUBLIC_URL to actual production origin.
   Production requires Supabase. Do not deploy with Netlify Drop.
9. Redeploy, visit `/api/health` (expect status ready) and test in two browser profiles.
10. Save the employer link AND private access code separately. Code is shown once;
    no password reset. Candidate receives only the `/c/` link.

## Commands

- `npm run dev` — local development
- `npm run selfcheck` — Node built-in unit and synthetic workflow checks
- `npm run doctor` — live Supabase read/write/cleanup verification
- `npm run lint` — ESLint (fix reported issues before submission)
- `npm run build` — production build
- `npm run start` — serve production build

## Implementation and known limits

Next.js App Router, JS, Tailwind, Supabase PostgreSQL. Server-only elevated key.
Access code (256 random bits) is SHA-256 hashed in DB; challenge-scoped HttpOnly cookie.
Private operations validate ownership; no browser database credentials.
Published rubrics are immutable through the UI. Candidate retry uses a fixed UUID
and verifies duplicate payload. No CV, rankings, AI scoring, timing, diagnosis, or surveillance.
Three starter templates and custom tasks, reading controls, bilingual customer service
content and partially localized Urdu candidate controls, optional per-tab drafts,
guided customer service response, saved human review and print report.
No full translation of custom tasks, guaranteed offline submission, external account
creation, credential recovery, production-grade abuse controls, automated accessibility
certification, or hiring decision automation. Use only synthetic data for hackathon.
The optional draft saves answer and reference in sessionStorage until submitted or cleared;
do not use on shared devices or include sensitive information. Server data is retained
until removed by the project administrator. Delete a test challenge in Supabase to
cascade-delete its submissions and reviews; verify the ID first.

Original uploaded ZIP had a truncated central directory and missing tail. Recoverable source
was CRC-checked; missing configuration and SQL reconstructed. Exact dependency versions were
recovered from its hidden dependency lock metadata; a full portable lockfile could not be
recovered. npm install creates the new lock. Registry access, live Supabase, and Netlify
were unavailable in the build environment. See docs/TEST_REPORT.md for actual checks.
Do not claim deployed or accessibility-compliant until you test.

See docs/TECHNICAL_BRIEF.md and docs/DEMO_SCRIPT.md for hackathon submission preparation.
