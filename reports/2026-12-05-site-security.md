# Security audit: ingredientbot.com, 2026-12-05

Scope: whole repo at `origin/staging` (037b1b0). All 52 `src/app/api/**/route.ts`, `src/middleware.ts`, `next.config.ts`, `src/lib/{auth,auth.config,admin,rate-limit,ssrf,input-limits,email,unsubscribe,report-page-url,public-content-cache,botid,env}.ts`, the admin pages, the public pages added since the 2026-10-31 audit (`/report`, `/unsubscribe/[token]`, `/admin/reports`), `prisma/schema.prisma`, `package.json`. Pipeline prerequisite: stage 6 `/build-features` is DONE.

Result: 0 CRITICAL, 0 HIGH, 3 MEDIUM, 6 LOW. Fixed: 2 MEDIUM + 2 LOW. Deferred: 1 MEDIUM (FOU-869), 4 LOW (not filed).

## Findings

| # | Sev | Where | Finding | Status |
|---|-----|-------|---------|--------|
| 1 | MEDIUM | `src/components/auth/login-form.tsx:15,38` | Open redirect after login. `router.push(searchParams.get('next'))` took any value, so `/login?next=https://evil.example` sent a freshly signed-in user off-site (credential-phishing follow-up page). Middleware only ever writes a pathname into `next`, but the param is attacker-suppliable in a link. | FIXED |
| 2 | MEDIUM | `src/lib/report-page-url.ts:16-24`, rendered at `src/app/(admin)/admin/reports/page.tsx:99` | Off-site link planted in the admin inbox by an anonymous reporter. The own-host branch returned `url.pathname` unchecked, so `https://ingredientbot.com//evil.example/x` was stored as `//evil.example/x` and rendered as a `<Link href>`, which a browser follows off-site. The bare-path branch also let `/<TAB>/evil.example` through (browsers strip tab/newline while parsing). The public `/api/report` endpoint needs no account. | FIXED |
| 3 | MEDIUM | `src/app/api/recipes/import/route.ts:59-121` | Save mode writes client-supplied `recipeData` to the Recipe row with no runtime validation or size bound (up to the 4.5 MB body limit; wrong-typed fields reach the recipe, print and public share renderers; bad `difficulty`/`title` gives a Prisma 500). Own-row only, not an IDOR. | DEFERRED, FOU-869 |
| 4 | LOW | `src/app/api/user/account/route.ts:43` | Account deletion did not invalidate the public-recipe cache, so a deleted user's shared `/r/[slug]` pages kept serving for up to an hour (recipe DELETE and share revoke already invalidate, FOU-852). | FIXED |
| 5 | LOW | `src/app/api/user/account/route.ts:24` | `password` not type-checked; a non-string reached `bcrypt.compare` and threw a 500. | FIXED |
| 6 | LOW | `src/lib/auth.ts:124-154` | `isAdmin` is copied into the JWT at sign-in and only refreshed on `update`; a demoted admin keeps admin until the token expires or `sessionsRevokedAt` is bumped. One admin today, so no practical exposure. | open |
| 7 | LOW | `src/app/api/cron/*/route.ts:19-20` | Cron secret compared with `!==` and accepted without the `Bearer ` prefix (carried from 2026-10-31). Not practically exploitable. | open |
| 8 | LOW | `auth/verify-email-change`, `user/email` | Confirming an email change does not revoke other sessions; `user/email` answers "Email already in use" before the password check (authenticated, 5/min). | open |
| 9 | LOW | `package.json` | `npm audit --omit=dev`: 1 critical, 3 high, 9 moderate, all in CLI/build tooling that never runs in a request: `cross-spawn` (Windows-only injection), `effect` via `@prisma/config` (`prisma` CLI, "fix" is a downgrade to 6.12), `minimatch` via `shadcn`, `terser`. `prisma` and `shadcn` sit in `dependencies` rather than `devDependencies`, which is why `--omit=dev` reports them. Installed `next` is 16.4.6. No runtime-reachable advisory. | open, upstream |

Carried from 2026-10-31 and re-verified as fixed: FOU-777 (SSRF guard now resolves DNS and checks every address, redirect hop re-validated, body capped at 1 MB) and FOU-778 (zod bounds on generate/chat/substitute/modify/dietary, chat roles enumerated). The duplicate CSP request header in `middleware.ts:151-152` is still there and still harmless.

## Fixes applied

- `src/lib/utils.ts`: new `safeLocalPath()` — returns a value only if it is a same-origin path (leading `/`, not `//`, no backslash, no control characters).
- `src/components/auth/login-form.tsx`: `next` goes through `safeLocalPath`, falling back to `/kitchen`.
- `src/lib/report-page-url.ts`: both branches go through `safeLocalPath`; three new cases in `src/lib/__tests__/report-page-url.test.ts`.
- `src/app/api/user/account/route.ts`: collects the user's public slugs before the delete and invalidates each; `password` must be a string.

Rows already stored before the fix: any `ErrorReport.pageUrl` beginning `//` would still render as an off-site link in `/admin/reports`. Staging and production were not queried (read-only prod access needs Cedar's say-so). The check is `SELECT id, "pageUrl" FROM "ErrorReport" WHERE "pageUrl" LIKE '//%' OR "pageUrl" ~ '[[:cntrl:]\\]';`.

## Classes with nothing found

- Secrets: none hardcoded. The Sentry ingest key in `middleware.ts` is public by design. No `.env*` tracked except `.env.example`.
- Auth / IDOR: every recipe, collection, pantry, meal-plan, cook, share, tags, nutrition, modify, substitute, chat, sous-chef, convert-diet, save-variant and cook-feedback handler resolves the row with `userId: session.user.id` (or fetch-then-compare for `meal-plan/slot/[id]` and `user/pantry/[id]`) before reading or writing. `recipes/[id]/fork` is `isPublic: true` scoped by design. All four `api/admin/*` routes check `isAdmin === true` in the handler; all six admin pages call `requireAdmin()`. Cron routes fail closed without `CRON_SECRET`. `api/report` takes `userId` and the signed-in email from the session only.
- Injection: the three `$queryRaw` uses are tagged templates. The one `exec` (`admin/scripts/[name]/run`) is admin-only, name-regex restricted, opt-in via `adminRunnable = true`. The one `dangerouslySetInnerHTML` renders `safeJsonLdString`. Report notification and transactional emails HTML-escape user text.
- Headers / CSRF: nonce CSP with `strict-dynamic` enforced from middleware, HSTS, nosniff, `X-Frame-Options: DENY`, `frame-ancestors 'none'`; JSON-only mutation routes behind SameSite session cookies; no CORS headers. Unsubscribe changes state on POST (server action), not GET.
- Rate limiting: global `/api` floor plus per-route limiters. `makeLimiter` still fails open when no Redis credentials are present unless `RATE_LIMIT_REQUIRED=true` (FOU-323, known and tracked); not re-checked against the production env.

## Verification

- `npx prisma generate && npx tsc --noEmit`: clean.
- `npx vitest run src/lib/__tests__/report-page-url.test.ts`: 8 passed.
- `npm run build` (env read from the shared checkout, not copied): succeeded.
- Not exercised in a browser: the login redirect and the admin link fixes are covered by type-check, the unit test and reading the code, not by an E2E run.
