# Ingredient Bot — Pipeline

**Domain**: ingredientbot.com
**Concept**: AI pantry-to-recipe generator — enter what you have, get streaming recipe suggestions. Make smart changes to recipes.
**Monetization**: Freemium — free recipe limit, Pro for unlimited
**Created**: 2026-04-06
**Design System**: Claude design system installed (2026-05-03)
**Last Updated**: 2026-12-19 (/qa-e2e run)

---

## Pipeline

| # | Stage | Command | Status | Runs | Last Run | Report |
|---|-------|---------|--------|------|----------|--------|
| 1 | Scaffold | /plan-init | DONE | 1 | 2026-04-06 | — |
| 2 | Code Scaffold | /build-scaffold | SKIPPED | 0 | — | — |
| 3 | Feature Research | /plan-research | DONE | 2 | 2026-04-09 | [view](reports/2026-04-09-site-research.md) |
| 4 | Feature Audit | /plan-feature-audit | DONE | 1 | 2026-04-11 | [view](reports/2026-04-11-site-audit.md) |
| 5 | Feature Triage | /plan-feature-triage | DONE | 1 | 2026-04-09 | [view](reports/2026-04-09-site-features.md) |
| 6 | Feature Install | /build-features | DONE | 1 | 2026-04-10 00:00 | [view](reports/2026-04-10-site-install.md) |
| 7 | Write Tests | /qa-spec-reconcile | DONE | 11 | 2026-06-30 | [view](reports/2026-07-01-qa-spec-reconcile.md) |
| 8 | Verify Build | /qa-spec-fix | DONE | 2 | 2026-05-03 | [view](reports/2026-05-03-tests-fix.md) |
| 9 | Database Review | /qa-db | DONE | 5 | 2026-12-09 | [view](reports/2026-12-09-site-db.md) |
| 10 | QA / Bug Check | /qa-bugs | STALE | 10 | 2026-12-09 | [view](reports/2026-12-08-site-bugs.md) |
| 11 | Button Audit | /qa-button-fix | DONE | 2 | 2026-11-27 | [view](reports/2026-07-19-qa-buttons.md) |
| 12 | Re-verify Tests | /qa-spec-fix | DONE | 2 | 2026-05-03 | [view](reports/2026-05-03-tests-fix.md) |
| 13 | Security Hardening | /qa-security | DONE | 10 | 2026-12-05 | [view](reports/2026-12-05-site-security.md) |
| 14 | Resilience Audit | /qa-resilience | DONE | 8 | 2026-12-09 | [view](reports/2026-09-27-qa-resilience.md) |
| 15 | AI Completion Audit | /qa-ai-completion | STALE | 1 | 2026-08-09 | — |
| 16 | Design System Install | /design-implement | STALE | 2 | 2026-06-25 | [view](reports/2026-04-18-site-design.md) |
| 17 | Token Hygiene | /qa-tokens | STALE | 6 | 2026-06-24 | [view](reports/2026-06-24-qa-tokens.md) |
| 18 | Copy Audit | /qa-copy | STALE | 4 | 2026-10-01 | [view](reports/2026-10-01-site-copy.md) |
| 19 | Navigation Audit | /qa-nav | STALE | 14 | 2026-11-22 | [view](reports/2026-07-13-qa-nav.md) |
| 20 | Performance Audit | /qa-perf | STALE | 4 | 2026-10-01 | [view](reports/2026-10-01-site-perf.md) |
| 21 | SEO Audit | /qa-seo | STALE | 2 | 2026-07-13 | [view](reports/2026-04-19-site-seo.md) |
| 22 | Accessibility Audit | /qa-a11y | STALE | 2 | 2026-07-15 | [view](reports/2026-07-15-qa-a11y.md) |
| 23 | E2E Gate | /qa-e2e | DONE | 27 | 2026-12-19 | [view](reports/2026-10-18-qa-e2e.md) |
| 24 | Env Sync | /ops-env-sync | PENDING | 0 | — | — |
| 25 | Domain Health | /ops-domain-health | PENDING | 0 | — | — |
| 26 | Lighthouse | /ops-lighthouse | PENDING | 0 | — | — |
| 27 | Client Update | /ops-client-report | PENDING | 0 | — | — |
| 28 | Launch | /ops-launch | PENDING | 0 | — | — |

**Progress: 22/28 stages complete (1 skipped)**

**Last Updated**: 2026-12-19 (/qa-e2e run)

---

## Feature Rounds

| Round | Triaged | Built | Failed | Remaining | Date |
|-------|---------|-------|--------|-----------|------|
| 1 | 50 | 11 | 0 | 39 | 2026-04-10 |

**Feature Totals**: 10 built this round — 39 PENDING, 0 FAILED

---

## Run Log

| Timestamp | Command | Duration | Result | Notes |
|-----------|---------|----------|--------|-------|
| 2026-04-06 | /plan-init | — | SUCCESS | Retroactively detected: FEATURES.md exists with 46 built features |
| 2026-04-09 | /plan-research | ~25 min | SUCCESS | 150 raw features → 50 synthesized (F24–F73); 5 mainstream + 5 niche competitors researched; FEATURES.md rewritten with full competitive intel |
| 2026-04-09 | /plan-feature-triage | — | SUCCESS | Phase 1: 50 triaged (50 build, 0 delay, 0 skip) |
| 2026-04-10 00:00 | /build-features | ~3h | SUCCESS | 10/10 built, 0 failed — Sprint 1 |
| 2026-04-11 | /plan-feature-audit | — | SUCCESS | 37 features scanned: 0 built, 3 partial (F31, F33, F57), 34 new |
| 2026-04-11 | manual install | ~30 min | SUCCESS | F31 Dietary Profile + F44 Pantry Inventory built; 2 new Prisma models, 3 API route groups, /pantry page, kitchen panel integration |
| 2026-04-11 | manual install | ~45 min | SUCCESS | F42 Dark Mode confirmed + polished, F43 PWA/Offline (manual sw.js, manifest.json, SwRegister, PwaInstallPrompt, /offline page), F26 Expiry-first mode (expiresAt field on PantryItem, migration deployed, expiry badges in pantry UI, expiry-first toggle in kitchen, amber nav badge, AI system prompt injection) |
| 2026-04-11 | /qa-tests-reconcile | ~8m | SUCCESS | new tests written, stale tests fixed, build clean |
| 2026-04-14 | /qa-db | — | SUCCESS | 9 issues found, 7 fixed (3 HIGH, 4 MEDIUM fixed; 2 LOW flagged only) |
| 2026-04-14 | /qa-tests-reconcile | ~5m | SUCCESS | 2 new test files (F24/F35, F42/F43/F45); kitchen-prefs API tests added; stale content-type mock fixed |
| 2026-04-17 | /qa-tests-reconcile | ~5m | SUCCESS | 1 new test file (kitchen-voice-input.spec.ts); F55 voice input + F34 cuisine selector expansion (14 cuisines) covered; 0 stale, 0 code fixes; build clean |
| 2026-04-18 | /qa-security | ~15m | SUCCESS | 8 issues found (1 HIGH, 5 MEDIUM, 2 LOW), all fixed; systemic fix added aiLimiter to 5 AI routes; SSRF hardened in /api/recipes/import; security headers in next.config.ts; HTML-escape in digest email |
| 2026-04-18 | /qa-design | ~10m | SUCCESS | 7 issues fixed: admin active-link indicator, shadcn Checkbox upgrade, emoji→Lucide icons, invalid Tailwind class, empty state improvement, settings card semantic markup, focus-visible ring |
| 2026-04-18 | /qa-nav | ~5m | SUCCESS | 1 orphan (/upgrade), 0 dead links; Option C applied (Kitchen-first, footer zone for Dashboard/Upgrade/Settings); build clean |
| 2026-04-15 | /qa-bugs | — | SUCCESS | QA bug fixes run 1 — see reports/2026-04-15-site-bugs.md |
| 2026-04-18 | /qa-bugs | — | SUCCESS | QA bug fixes run 2 — see reports/2026-04-18-site-bugs.md |
| 2026-04-18 | /qa-perf | — | SUCCESS | Performance audit fixes |
| 2026-04-19 | /qa-seo | ~15m | SUCCESS | 14 issues found (1 CRITICAL, 3 HIGH, 4 MEDIUM, 6 LOW); 13 fixed: Recipe+WebApp JSON-LD, canonicals, OG image, twitter card, sitemap (auth-gated /kitchen removed, public recipe entries added), robots env var fix, privacy/terms OG, (app)/loading.tsx; 1 accepted (offline page client directive needed); build clean |
| 2026-04-19 | /qa-a11y | ~10m | SUCCESS | 11 issues found, 11 fixed: skip-to-content link, main landmarks, nav aria-label, delete/remove button labels, role="alert" on 4 error forms, PWA prompt role fix, share dialog role, focus rings, prefers-reduced-motion CSS; build clean |
| 2026-04-23 | /qa-tests-reconcile | ~4m | SUCCESS | 24 new tests across 3 files (kitchen-modifiers-f74-f79, recipe-import-f62, recipe-tags-f38); 0 stale fixed, 0 code fixes; npm run build clean |
| 2026-04-23 02:50 | /qa-tests-fix | ~55m | SUCCESS | 197/197 passing; initial 54/143 → systemic fixes (NEXTAUTH_URL → localhost, seed test user) recovered auth cascade → agent fixed 13 residuals (LOCKED_PUBLIC_PATHS, settings layout, streaming waits); commit 825a389 |
| 2026-04-24 | coming-soon gate | ~2m | SUCCESS | Middleware gate + /coming-soon page deployed; COMING_SOON=true set on Vercel production; staging unaffected |
| 2026-05-02 | /qa-tests-reconcile | ~10m | SUCCESS | 14 new tests written, 0 stale tests fixed, 0 code fixes |
| 2026-05-03 | /qa-tests-fix | ~7m | SUCCESS | 210 passed, 27 skipped — R3: 5 fixes (env.ts preprocess, strict-mode locator, waitForResponse race fix, expiry-first API seed, networkidle→domcontentloaded) |
| 2026-05-03 | /qa-db | ~5m | SUCCESS | 6 issues found (0 CRITICAL, 2 HIGH, 2 MEDIUM, 2 LOW); 2 HIGH fixed (unbounded findMany on meal-plan picker + dashboard streak query); MEDIUM/LOW reported only |
| 2026-05-03 | /qa-bugs | ~8m | SUCCESS | 9 issues found (0 CRITICAL, 4 HIGH, 5 MEDIUM, 0 LOW); 4 HIGH fixed (AI route try/catch); 5 MEDIUM reported only |
| 2026-05-03 23:01 | /qa-security | ~30m | SUCCESS | 7 issues found (2 HIGH, 4 MEDIUM, 1 LOW), all 7 fixed; cron fail-open closed on welcome-drip + meal-plan-digest; NEXT_PUBLIC_CRON_SECRET removed via /api/admin/trigger-cron proxy; JSON-LD XSS hardened with safeJsonLdString helper on /r/[slug] + /; password reset/change now bump sessionsRevokedAt; password change route rate-limited; SSRF guard now decodes octal/hex/decimal IPv4 + redirect: 'manual' on import fetch; build clean |
| 2026-05-04 | /qa-nav | ~5m | SUCCESS | 30 routes, 0 orphans, 0 dead links, 100% coverage; Option C applied (Kitchen/Recipes/Account groupings); fixed semantic mismatch (Collections+Import moved from ACCOUNT→RECIPES); removed unused LayoutDashboard import; tsc clean |
| 2026-05-04 | /qa-perf | ~10m | SUCCESS | 5 issues found (3 HIGH, 2 MEDIUM), all 5 fixed; removed 'use client' from collection-detail-client + cooking-heatmap; parallelized 3 sequential Prisma query pairs (recipe/[id], cook route, history allTagRows); build clean |
| 2026-05-04 | /qa-nav | ~5m | SUCCESS | 30 routes, 0 orphans, 0 dead links, 100% coverage; Option C applied (normalize public footers); landing page + /r/[slug] now have Privacy/Terms footer links; tsc clean |
| 2026-05-08 | /qa-tests-reconcile | ~4 min | SUCCESS | see 2026-05-08-tests-reconcile.md |
| 2026-05-08 12:30 | /qa-tests-fix --project chromium | ~10m | SUCCESS | 63/63 passing — R1: middleware /r/ public path + dietary-profile testids + spice-slider testid + fresh-context anon test. [view](reports/2026-05-08-tests-fix.md) |
| 2026-05-08 | /qa-security | ~10m | SUCCESS | 6 issues found (0 CRITICAL, 0 HIGH, 2 MEDIUM, 4 LOW); 3 fixed (2 MEDIUM + 1 LOW): NextAuth credentials login rate-limit, account-delete bcrypt rate-limit, requireAdmin() defense-in-depth on 3 admin pages; 3 LOW deferred. [view](reports/2026-05-08-site-security.md) |
| 2026-05-08 | /qa-db | ~8m | SUCCESS | 8 issues found (0 CRITICAL, 3 HIGH, 3 MEDIUM, 2 LOW); 6 fixed (all HIGH+MEDIUM): missing selects on chat/modify/cook/print routes, unbounded collection detail, AICallLog missing userId index + @@map; 2 LOW deferred (db push needed for table renames). [view](reports/2026-05-08-site-db.md) |
| 2026-05-08 | /qa-tokens | ~3m | SUCCESS | 6 raw-palette grayscale fixes in print-recipe-view (screen vs print: classes), 1 text-white→text-primary-foreground in recipe-detail checkmark; cooking-mode dark overlay + emails/cron/global-error left intentional; tsc clean. [view](reports/2026-05-08-qa-tokens.md) |
| 2026-05-08 22:09 | /qa-tests-iphone | ~1m | SUCCESS | 4/4 passed on iphone (WebKit/iPhone 14), no fixes needed. [view](reports/2026-05-08-tests-fix-2.md) |
| 2026-05-09 08:18 | /qa-bugs | ~6m | SUCCESS | 5 issues found (0/0/4/1); 3 MEDIUM fixed (cron + verify-email-change try/catch); 1 MEDIUM deferred → FOU-61 (admin empty states); 1 LOW deferred (middleware→proxy portfolio sweep). [view](reports/2026-05-09-site-bugs.md) |
| 2026-05-09 | /qa-nav | ~5m | SUCCESS | 30 routes, 0 orphaned, 0 dead links; Option C applied (Import moved Kitchen→Kitchen section; Recipes→Library label); build clean. [view](reports/2026-05-09-site-nav.md) |
| 2026-05-09 | /qa-tests-sync | ~8m | SUCCESS | 2 new test files (3 features), 0 stale fixed |
| 2026-05-09 16:30 | /qa-security | ~10m | SUCCESS | 5 issues found (0/0/1/4); 3 fixed (1 MEDIUM + 2 LOW): next@16.2.6 DoS advisory, analyze-photo mime allowlist, GOOGLE_GENERATIVE_AI_API_KEY env validation; 2 LOW deferred (verify-email-change rate-limit, share host-header trust). [view](reports/2026-05-09-site-security.md) |
| 2026-05-09 17:00 | /qa-resilience | ~3m | SUCCESS | 4 findings, 0 AUTO, 4 MANUAL (2 MEDIUM unprotected handlers, 1 LOW no resilience spec, 1 LOW minimal health). No code changes. [view](reports/2026-05-09-resilience.md) |
| 2026-05-09 | /qa-nav | ~5m | SUCCESS | 30 routes, 0 orphans, 0 dead links, 100% coverage; Option B applied (noun-led: Kitchen/Recipes/Insights/Account, Import moved to Recipes, Insights promoted to own section, in-app Privacy/Terms footer added); build clean. [view](reports/2026-05-09-site-nav-2.md) |
| 2026-05-09 19:00 | /qa-nav | ~3m | SUCCESS | Re-audit of post-Run-2 state: 30 routes, 0 orphans, 0 dead links, 100% coverage; Option B confirmed correct, no changes applied. [view](reports/2026-05-09-nav-3.md) |
| 2026-05-10 07:25 | /qa-nav | ~5m | SUCCESS | 30 routes, 0 orphans, 0 dead links (2 scanner false-positives cleared), 100% coverage; Option B confirmed correct, no changes applied. [view](reports/2026-05-10-site-nav.md) |
| 2026-05-10 | /qa-tokens | ~5m | SUCCESS | 2 focus-visible ring fixes (dietary-profile badge remove button, history tag filter buttons); 0 hex, 0 palette, 0 dark: changes needed. [view](reports/2026-05-10-qa-tokens-2.md) |
| 2026-05-10 | /qa-tokens | ~5m | SUCCESS | Inline styles removed from global-error.tsx (→ Tailwind classes); 7 focus-visible rings added (cooking-mode: progress bar steps, timer reset/play/skip/ingredients, exit link; app-nav close button; recipe-tags autocomplete suggestion button); 0 raw palette or hex in non-exempt files. [view](reports/2026-05-10-qa-tokens-3.md) |
| 2026-05-15 | /qa-tests-android | 16m | PARTIAL | 3/4 pass, 1 fail (login form test for authed user — needs clearCookies) [view](reports/2026-05-15-qa-tests-android.md) |
| 2026-05-15 | /qa-tests-android | 1m | SUCCESS | android: 100% pass after auth/CSP fixes [view](reports/2026-05-15-qa-tests-android.md) |
| 2026-05-23 | /qa-spec-sync | 8m | SUCCESS | Reconciled E2E specs: added utility-pages.spec.ts (auth/public utility routes). 11 stale testids and 3 orphan specs were scanner false positives (template literals). Skipped 300+ admin/dynamic/token routes. [view](reports/2026-05-09-tests-reconcile.md) |
| 2026-06-01 | /qa-smoke | ~5m | SUCCESS | @smoke tier setup — tagged 15 critical tests @smoke (auth/conversion/core happy-path/error+empty) + added test:e2e:smoke (--grep @smoke) and test:e2e:full scripts. Two-tier E2E: fast smoke vs full suite. |
| 2026-06-01 | /qa-spec-sync | 1m | PARTIAL | 5 missing specs: all admin or dynamic [id] routes — skipped intentionally untestable routes [view](reports/2026-05-09-tests-reconcile.md) |
| 2026-06-03 | /qa-db | 8 minutes | SUCCESS | 4 issues found, 4 fixed (1 missing index, 2 broad selects, 1 cron cap) [view](reports/2026-06-04-site-db.md) |
| 2026-06-04 | /qa-bugs | 4m | SUCCESS | 1 MEDIUM (text overflow on saved-recipe card title), fixed; build passed [view](reports/2026-06-04-site-bugs.md) |
| 2026-06-05 | /qa-spec-fix | 8m | PARTIAL | 42->31: storageState; <main>+form residuals (FOU-134) [view](reports/2026-06-05-e2e-reconcile.md) |
| 2026-06-06 | /qa-security | 12m | SUCCESS | 3 LOW found, 3 fixed (next 16.2.7 bump, share host hardened, verify-email-change rate limit); 0 deferred [view](reports/2026-06-06-site-security.md) |
| 2026-06-06 | /qa-resilience | 3m | SUCCESS | try/catch wrap on 5 AI recipe routes (chat, save-variant, cook, generate, import) [view](reports/2026-05-09-resilience.md) |
| 2026-06-06 | /qa-tokens | 5m | SUCCESS | mechanical token hygiene pass — focus-visible rings added to 6 bare buttons; all raw palette violations were intentional (cook mode, email, print) [view](reports/2026-06-06-qa-tokens.md) |
| 2026-06-07 | /qa-copy | 4m | SUCCESS | Copy audit: 0 blockers, 0 typos, 0 voice/CTA issues — clean copy throughout [view](reports/2026-06-07-ingredientbot-copy.md) |
| 2026-06-07 | /qa-spec-sync | 5m | SUCCESS | E2E reconcile — 2 new spec files (5 routes) [view](reports/2026-05-09-tests-reconcile.md) |
| 2026-06-24 | /qa-tokens | 5m | SUCCESS | Mechanical token hygiene: hardcoded hex → semantic tokens; print/email/Satori/dynamic-color exemptions documented [view](reports/2026-06-24-qa-tokens.md) |
| 2026-06-25 | /design-implement | — | SUCCESS | Manual design-system pass; recorded retroactively [view](reports/2026-04-18-site-design.md) |
| 2026-06-26 | /qa-copy | 5m | SUCCESS | Copy audit: 2 fixes (method label consistency + auth casing); 1 ambiguous blocker (dead Stripe CTA); 4 voice drift + 3 weak CTAs flagged for review [view](reports/2026-06-26-ingredientbot-copy.md) |
| 2026-06-27 | /qa-nav | 5m | SUCCESS | Nav audit: orphans classified, reorg proposals issued [view](reports/2026-05-10-site-nav.md) |
| 2026-06-27 | /qa-nav | 3m | SUCCESS | Nav audit: 2 orphans, 0 dead links [view](reports/2026-05-10-site-nav.md) |
| 2026-06-30 | /qa-spec-reconcile | 8m | SUCCESS | 3 findings, all false positives (dynamic admin routes). [view](reports/2026-07-01-qa-spec-reconcile.md) |
| 2026-07-01 | /qa-spec-fix | N/A | PARTIAL | E2E 29->3: auth-gate + reset-password heading; 3 pantry/history residuals [view](reports/2026-07-01-qa-spec-fix.md) |
| 2026-07-01 | /qa-spec-fix | N/A | SUCCESS | E2E 29->0: auth-gate storageState + selector/testid fixes (warm DB) [view](reports/2026-07-01-qa-spec-fix.md) |
| 2026-07-02 | /qa-perf | 4m | SUCCESS | 0 perf issues found, 0 fixed — tree clean across all 5 phases [view](reports/2026-07-02-site-perf.md) |
| 2026-07-13 | /qa-nav | 1m | SUCCESS | Clean — 0 orphans, 0 dead links [view](reports/2026-07-13-qa-nav.md) |
| 2026-07-13 | /qa-nav | 1m | SUCCESS | Nav audit: 0 dead links, orphans within existing structure (no reorg needed) [view](reports/2026-07-13-qa-nav.md) |
| 2026-07-13 | /qa-seo | 1m | SUCCESS | SEO presence audit clean — sitemap/robots/metadataBase/rootMeta/JSON-LD/OG/page-meta all present, 0 findings [view](reports/2026-04-19-site-seo.md) |
| 2026-07-15 | /qa-a11y | 3m | SUCCESS | a11y: 6 fixed (5 focus-ring, 1 input-label); 2 skipped (skip-link/primitive); tsc clean [view](reports/2026-07-15-qa-a11y.md) |
| 2026-07-15 | /qa-e2e | 25m | SUCCESS | E2E suite green (chromium full + @smoke mobile). [view](reports/2026-07-01-qa-spec-fix.md) |
| 2026-07-18 | /qa-button-fix | 1s | SUCCESS | 0/0, no public CTA to test [view](reports/2026-07-19-qa-buttons.md) |
| 2026-07-19 | /qa-bugs | 5m | SUCCESS | 3 findings, 0 fixed, clean (1 MEDIUM deferred) [view](reports/2026-07-19-site-bugs.md) |
| 2026-07-20 | /qa-security | 15m | SUCCESS | 5 issues (3 HIGH deps, 1 MEDIUM postcss-in-next → FOU-239 deferred, 1 LOW verify-email limiter); 4 fixed, 1 deferred [view](reports/2026-07-20-site-security.md) |
| 2026-07-20 | /qa-resilience | 1m | SUCCESS | Clean — no findings (err/health/mw/rl/sentry/prisma/api/cron all pass) [view](reports/2026-07-20-qa-resilience.md) |
| 2026-07-20 | /qa-nav | 1m | SUCCESS | Clean nav coverage, no orphans or dead links. [view](reports/2026-07-13-qa-nav.md) |
| 2026-08-01 | /qa-e2e | 25m | SUCCESS | 101/101 chromium pass (46s); added allergen-disclaimer @smoke test, verified on iphone+android; runner 1200s timeout was tooling not tests [view](reports/2026-07-01-qa-spec-fix.md) |
| 2026-08-01 | /qa-security | 20m | SUCCESS | 8 issues (2 HIGH allergen-safety, 6 MEDIUM deps); 2 fixed (modify+chat now use dietaryModel); 6 deferred to FOU-239 (upstream-blocked) [view](reports/2026-08-02-site-security.md) |
| 2026-08-01 | /qa-resilience | 1m | SUCCESS | clean — no findings across all resilience checks [view](reports/2026-08-02-site-resilience.md) |
| 2026-08-09 | /qa-ai-completion | 12m | SUCCESS | 2 findings, both resolved: 1 no-try-catch, 1 orphan-export; allergen lane untouched — |
| 2026-08-13 | /qa-e2e | 45m | PARTIAL | 106/107 pass, 1 fail (FOU-388, newly-surfaced strict-mode dup). Added ingredients-recipes.spec.ts covering 3 routes. [view](reports/2026-08-13-qa-e2e.md) |
| 2026-08-17 | /qa-e2e | 1m | SUCCESS | Clean run, no changes. [view](reports/2026-08-17-qa-e2e.md) |
| 2026-08-17 | /qa-e2e | 7m | SUCCESS | iPhone/WebKit @smoke tier: all tests pass, 0 failures [view](reports/2026-08-17-qa-e2e.md) |
| 2026-08-17 | /qa-e2e | 1m | SUCCESS | 23/23 pass, 0 fail (android) [view](reports/2026-08-17-qa-e2e.md) |
| 2026-08-20 | /qa-e2e | 95m | SUCCESS | Sprint: pantry closed (F26/F44/F46/F50 to 💤 — model, data and /api/user/pantry routes kept) + F86-F90 shipped. 183/192 Playwright pass across chromium/iphone/android; the 2 iPhone kitchen failures are pre-existing on main (3/3 there) and filed as FOU-413. Merged to staging. [view](reports/2026-08-17-qa-e2e.md) |
| 2026-08-22 | /qa-e2e | 32m | SUCCESS | chromium suite green, 0 failures [view](reports/2026-08-22-qa-e2e.md) |
| 2026-08-29 | /qa-security | 20m | SUCCESS | 2 issues found (1 HIGH fixed, 1 HIGH deferred FOU-453); vision/SSRF/allergen lanes verified clean [view](reports/2026-08-29-site-security.md) |
| 2026-09-08 | /qa-e2e | 6m | SUCCESS | 143/148 pass, 0 fail. Added change-password spec. sous-chef-answer stale-testid was a conditional-spread false positive. [view](reports/2026-09-08-qa-e2e.md) |
| 2026-09-08 | /qa-e2e | 6m | SUCCESS | 143/148 pass, 0 fail (was 1). Fixed a one-shot textContent race exposed by the FOU-321 disclaimer, and an SSR stream-doubling strict-mode violation on collections-heading. Gate for the 8-commit promotion. [view](reports/2026-09-09-qa-e2e.md) |
| 2026-09-09 | /qa-e2e | 4m | SUCCESS | FOU-344 per-account login lockout. E2E gate 143/148 pass, 0 fail (chromium). Migration applied staging then production. [view](reports/2026-09-09-fou344-lockout.md) |
| 2026-09-10 | /qa-e2e | 8m | SUCCESS | 145/153 pass, 0 fail; 1 stale-testid finding was a conditional-spread false positive [view](reports/2026-09-10-qa-e2e.md) |
| 2026-09-16 | /qa-resilience | 1m | SUCCESS | Clean: err/health/mw/rl/sentry/prisma all present, 100% API try/catch, crons authed [view](reports/2026-08-02-site-resilience.md) |
| 2026-09-17 | /qa-e2e | 20m | SUCCESS | 0 fail (145/153); 1 stale-testid finding was a conditional spread testid, false positive [view](reports/2026-09-17-qa-e2e.md) |
| 2026-09-19 | /qa-bugs | 6m | PARTIAL | 8 findings, 0 fixed — all filed to the local tracker (FOU-601..620) [view](reports/2026-07-19-site-bugs.md) |
| 2026-09-27 | /qa-resilience | 6m | SUCCESS | Clean — no resilience findings. [view](reports/2026-09-27-qa-resilience.md) |
| 2026-10-01 | /qa-perf | 3m | SUCCESS | 5 perf issues found, 0 fixed; filed FOU-706, FOU-707 [view](reports/2026-10-01-site-perf.md) |
| 2026-10-01 | /qa-copy | 3m | SUCCESS | Audit only, no fixes applied: 8 blockers, 5 typos, 11 voice, 6 CTAs [view](reports/2026-10-01-site-copy.md) |
| 2026-10-17 | /qa-security | 12m | PARTIAL | 2 findings (1 CRITICAL dep deferred FOU-758, 1 MEDIUM SSRF fixed) [view](reports/2026-10-17-site-security.md) |
| 2026-10-17 | /qa-e2e | 10m | SUCCESS | chromium 0 fail [view](reports/2026-10-18-qa-e2e.md) |
| 2026-10-31 | /qa-bugs | 30m | PARTIAL | 5 bugs found, 3 fixed; FOU-781/782/783 deferred [view](reports/2026-10-31-site-bugs.md) |
| 2026-11-12 | /qa-e2e | 25m | SUCCESS | chromium full suite green; reconcile in sync [view](reports/2026-10-18-qa-e2e.md) |
| 2026-11-21 | /qa-bugs | 40m | SUCCESS | 0 C/H/M, 8 low; allergen disclaimer verified everywhere [view](reports/2026-10-31-site-bugs.md) |
| 2026-11-21 | /qa-nav | 1m | SUCCESS | 1 orphan(s), 0 dead link(s); no edits [view](reports/2026-07-13-qa-nav.md) |
| 2026-11-22 | /qa-nav | 1m | SUCCESS | 0 orphan(s), 0 dead link(s); no edits [view](reports/2026-07-13-qa-nav.md) |
| 2026-11-23 | /qa-resilience | 3m | SUCCESS | Clean, no findings [view](reports/2026-09-27-qa-resilience.md) |
| 2026-11-27 | /qa-button-fix | 6m | SUCCESS | all rows pass on staging (gurumind/jetsetfx AI rows passed after AI broker redeploy) [view](reports/2026-07-19-qa-buttons.md) |
| 2026-11-28 | /qa-e2e | 45m | SUCCESS | allergen 500 fixed (force-dynamic, 4d914d8); new admin-reports + unsubscribe-invalid specs [view](reports/2026-10-18-qa-e2e.md) |
| 2026-12-05 | /qa-security | 35m | SUCCESS | 9 issues found (0 CRITICAL, 0 HIGH, 3 MEDIUM, 6 LOW), 4 fixed (2 MEDIUM + 2 LOW): login ?next= open redirect, off-site link via report pageUrl, account-delete cache invalidation; 1 MEDIUM deferred to FOU-869 [view](reports/2026-12-05-site-security.md) |
| 2026-12-09 | /qa-bugs | 3m | SUCCESS | 5 bugs found, 2 fixed; FOU-958 filed [view](reports/2026-12-08-site-bugs.md) |
| 2026-12-09 | /qa-db | 2m | SUCCESS | 3 issues found, 1 fixed; FOU-962, FOU-963 filed [view](reports/2026-12-09-site-db.md) |
| 2026-12-09 | /qa-e2e | 25m | SUCCESS | 1 fail cleared: SSR-doubled heading scoped via main [view](reports/2026-10-18-qa-e2e.md) |
| 2026-12-09 | /qa-resilience | 5m | SUCCESS | clean - no resilience findings [view](reports/2026-09-27-qa-resilience.md) |
| 2026-12-19 | /qa-e2e | 60m | SUCCESS | E2E green after scoping collections-new-btn through main (SSR doubling) [view](reports/2026-10-18-qa-e2e.md) |
