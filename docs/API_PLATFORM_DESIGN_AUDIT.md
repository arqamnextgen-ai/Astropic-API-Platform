# API PLATFORM DESIGN AUDIT

**Product:** ASTROPIC API Platform (`ASTROPIC AI`)  
**Audit Date:** 2026-12-20  
**Scope:** Full-stack frontend (`client/src/`) and Express gateway (`server/src/`)

---

## 1. Findings from Baseline Repository Audit

| Area | Prior State | Gap Identified | Redesign Resolution |
| :--- | :--- | :--- | :--- |
| **Visual Identity** | Editorial ivory (`#fbfbf9`), crimson (`#8b0000`), serif `Bodoni Moda` headings | Resembled an editorial publication rather than Stripe/Cloudflare-tier API infrastructure | Replaced with `#F8FAFC` Cloud White, `#111827` Deep Ink, `#635BFF` Developer Indigo, `#12A594` Mint Teal, `#0C1422` Dark Console |
| **Typography** | `Bodoni Moda` + `Tenor Sans` across console headers and body copy | Decorative serif typography degraded readability in tables, logs, and console views | Adopted `Inter` UI body, `Geist` headings, `Manrope` docs headings, `Geist Mono` technical text, `GFS Didot` restricted to numbered hero markers |
| **Telemetry Integrity** | `DashboardPage.tsx` and `UsagePage.tsx` displayed hardcoded fallback figures (`142.84`, `1,918,420`, `428`) | Fabricated metrics violated developer trust when no logs existed | Removed all hardcoded fallbacks; views render live `/api/usage/summary` data and explicit empty states |
| **Secret Exposure** | `PlaygroundPage.tsx` and `QuickstartPage.tsx` embedded `sk-astropic-demo-live-key-2026-prod` in browser bundles | Exposed a live credential in client-side source | Removed hardcoded secret from client code; introduced `/api/playground/execute` secure proxy |
| **Gateway Security** | `gateway.ts` checked key hash and revocation, but skipped scope enforcement, expiration, and spend caps | Scoped keys (`models:read`) could invoke write endpoints; expired keys were accepted | Added route-level scope checks (`403 insufficient_scope`), expiration validation (`401`), spend caps (`429`), and key rotation |
| **Console Coverage** | Missing `/console/limits`, `/console/team`, `/console/overview`, organisation selector, global search | Incomplete enterprise governance workflows | Added `/api/org`, `/api/org/team`, `/api/org/limits`, `LimitsPage.tsx`, `TeamPage.tsx`, and unified `ConsoleLayout` top bar |
