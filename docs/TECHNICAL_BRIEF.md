# PROOF, NOT PAPER — Technical brief

SOFTCOM '27 | Inclusion and Accessibility

## Problem and intended user
An Urdu-speaking, self-taught applicant for an Urdu-capable customer service role may
be able to respond to customers but struggle with English-heavy timed assessments.
The application removes avoidable language, reading and response-format barriers.
It does not determine hiring outcomes.

## Four design questions
- User: job seeker who communicates more comfortably in Urdu than English and faces a rigid assessment format.
- Barrier: difficulty demonstrating role-relevant skills through an inaccessible assessment.
- Interaction: plain-language bilingual task, text response, keyboard controls, reading preferences, optional guided writing.
- Success: the candidate can begin in two minutes without an operator; complete, review and submit a response independently.

## Architecture
Browser (employer / candidate) → Next.js server (validation and authorization) → Supabase PostgreSQL.
Netlify serves the full-stack Next.js app through its framework adapter.
Data model: challenges 1-to-many submissions; submissions 1-to-0-or-1 reviews.
The public task is intentionally readable by link; private work requires an employer access code.
Only server code reads the secret API key; anon/authenticated table privileges are revoked.
A random private code is hashed in the database and stored in an HttpOnly cookie after unlock.
Every private submission read is scoped to challenge ID. Review criteria are validated server-side.
No candidate account or diagnosis is required. A work sample is one source of evidence.

## Testing and limitations
See TEST_REPORT.md. Perform the live database and two-browser authorization tests before claiming deployment.
Language localization is limited to candidate workflow controls and the flagship content.
No background offline sync, automatic translation, AI scoring, or fully audited production security.
The candidate and employer should be able to communicate in the permitted response language.
Readability and keyboard support are design targets, not a WCAG certification.

## Sources and credits
Original team source from proof-not-paper.zip (recovered source files), enhanced with AI assistance
at the team's request. Team should confirm sprint rules and credit assistance accurately.
Next.js, React, Tailwind CSS, Supabase JS, ESLint: open-source dependencies; license information
is distributed by npm on installation. Brand mark and editorial layout are simple original CSS.
No external stock imagery or paid API required.
Official references:
https://nextjs.org/docs
https://supabase.com/docs/guides/api/creating-routes
https://supabase.com/docs/guides/getting-started/api-keys
https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/
https://docs.netlify.com/build/functions/environment-variables/
https://www.w3.org/TR/WCAG22/
