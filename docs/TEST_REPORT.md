# Verification report

## Verified in the artifact environment
- All 36 JavaScript / JSX / MJS / CJS files parsed with TypeScript parser, zero syntax errors.
- Local project-relative imports resolved.
- Node 22.16.0: `npm run selfcheck`, 3 suites of checks passed (template validation,
  credentials and mock workflow including duplicate payload, scoped retrieval and review).
- Source archive rebuilt without secrets, original dependencies or build artifacts.

## Not verified here
- Full dependency install / lockfile / lint / Next.js build (npm registry DNS unavailable).
- Supabase SQL execution and database connection (requires user's project and private key).
- Browser rendering, automated/manual accessibility, real assistive technology and mobile testing.
- Netlify deployment and production authentication/session behavior.

## Required before submission
1. npm install, npm run lint, npm run build, npm run doctor.
2. Open local app in Chrome; create customer service task, copy candidate link, save employer link and code.
3. In incognito or another browser, open candidate link; try keyboard, larger text, contrast, Urdu, free and guided mode.
4. Submit an invented response; refresh employer workspace; review all criteria, save, refresh and print evidence.
5. In incognito, open employer link without code; ensure private data is not visible. Wrong code must fail.
6. Create a second challenge; unlock it but try opening a submission from first challenge under second ID; no data should appear.
7. On Supabase, verify anon/authenticated table privileges are disabled. Use only synthetic data.
8. Test at 320 CSS px, 200% zoom, keyboard-only and at least one actual screen reader.
9. Disconnect network before submit; failure must be clear and text preserved. Reconnect and retry; one row only.
10. Deploy to Netlify; test health endpoint and repeat full workflow in separate browsers/devices.
11. Ask unfamiliar participant to complete task without instructions, obtain consent before recording.
