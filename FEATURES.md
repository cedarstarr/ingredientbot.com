# Ingredient Bot — Feature Index

**Vision**: The definitive AI-native kitchen — enter what you have, stream a recipe instantly, then shape it to your exact taste.

**Last Updated**: 2026-09-02

---

## ✅ Built

- ✅ F01 Split-panel kitchen at `/kitchen` [Hook]
- ✅ F02 AI recipe generation (streaming, claude-sonnet-4-6 + claude-haiku-4-5) [Hook]
- ✅ F03 Recipe detail pages with structured data [Core]
- ✅ F04 Photo-based recipe analysis [Hook]
- ✅ F05 Recipe modification system + modification toolbar [Sticky]
- ✅ F80 Save AI variant as new recipe (modifications + substitutions) [Sticky]
- ✅ F06 Saved recipes collection [Sticky]
- ✅ F07 Meal planner with weekly slots [Sticky]
- ✅ F08 Grocery list sheet (generated from recipes) [Sticky]
- ✅ F09 Recipe search and filtering [Core]
- ✅ F93 Reverse ingredient search — "What can I make?" at `/what-can-i-make` [Hook]
- ✅ F94 Cook this — fork a library recipe so the AI modifiers can run on it [Sticky]
- ✅ F10 Dashboard [Core]
- ✅ F11 Settings page [Core]
- ✅ F12 Admin panel (users, audit logs, scripts, AI debug) [Core]
- ✅ F13 Auth (credentials-only, public signup, email verification, password reset) [Core]
- ✅ F14 Email system (welcome, verify, password reset via ZeptoMail) [Core]
- ✅ F15 Welcome drip cron job [Sticky]
- ✅ F16 Error boundary, loading skeleton, rate limiting [Core]
- ✅ F17 Cookie consent banner + Plausible analytics [Core]
- ✅ F18 Notification preferences (marketing, product) [Core]
- ✅ F19 Sign out all devices [Core]
- ✅ F20 Email change flow [Core]
- ✅ F21 Audit logging [Core]
- ✅ F22 Health check API [Core]
- ✅ F23 Sitemap + robots.txt + OpenGraph image [Core]
- ✅ F24 Recipe regeneration (one-click "try again") [Hook]
- ✅ F25 Ingredient substitution suggestions [Hook]
- ✅ F29 Cooking mode (full-screen step-by-step, screen-on) [Hook]
- ✅ F30 Freemium gate + Pro upgrade [Hook]
- ✅ F36 Nutrition estimate per recipe [Core]
- ✅ F37 Recipe history (full archive, searchable) [Core]
- ✅ F38 Recipe tagging (auto by cuisine/protein/method + manual) [Core]
- ✅ F39 Recipe collections/folders [Core]
- ✅ F40 Print recipe view [Core]
- ✅ F41 Recipe completion tracking ("cooked this") [Core]
- ✅ F81 Public recipe browse by cuisine at `/recipes` [Core]
- ✅ F82 Ingredient glossary at `/ingredients` [Core]
- ✅ F85 Allergen reference glossary at `/allergens` [Core]
- ✅ F86 "What's for dinner tonight?" card + single Options disclosure [Hook]
- ✅ F87 Derived palate profile injected into generation [Sticky]
- ✅ F88 Post-cook outcome loop with AI next-time tip [Sticky]
- ✅ F89 Voice sous-chef in cooking mode [Hook]
- ✅ F90 Meal timing orchestrator [Vibe]
- ✅ F91 Password complexity policy + admin-forced password change [Core]
- ✅ F95 Report an error form [Core]

## 🛠 Planned / In Progress

- 💤 F26 Expiry-first mode [Hook]
- ✅ F27 Recipe sharing with public permalink [Hook]
- ✅ F28 Leftover optimizer mode [Hook]
- ✅ F31 Dietary profile (persistent preferences across all generations) [Core]
- ✅ F32 Prep time filter [Core]
- ✅ F33 Serving size slider with live scaling [Core]
- ✅ F34 Cuisine selector [Core]
- ✅ F35 Difficulty selector [Core]
- ✅ F42 Dark mode [Core]
- ✅ F43 PWA / offline saved recipes [Core]
- 💤 F44 Pantry inventory (persistent, tracked between sessions) [Sticky]
- ✅ F45 Weekly meal plan email digest [Sticky]
- 💤 F46 Expiration date tracking [Sticky]
- ✅ F47 Recipe completion history + streak [Sticky]
- 🛠 F48 Nutritional summary over time (weekly/monthly) [Sticky]
- 🛠 F49 Family profile (multi-eater with different restrictions) [Sticky]
- 💤 F50 Smart grocery list (missing items vs pantry state only) [Sticky]
- ✅ F51 Recipe rating (personal 1–5 stars) [Sticky]
- 🛠 F52 Referral program (extra credits) [Sticky]
- ✅ F53 Budget mode (prefer cheaper ingredient combos) [Sticky]
- ✅ F54 "Impress me" zero-input generation mode [Vibe]
- ✅ F55 Voice input for ingredients [Vibe]
- 🛠 F56 Leftover photo mode (snap leftovers, AI detects contents) [Vibe]
- 🛠 F57 Recipe card PDF export [Vibe]
- 🛠 F58 Weekly meal themes ("Taco Tuesday + Pasta Wednesday") [Vibe]
- 🛠 F59 Macro-targeting mode (generate recipes hitting protein/carb targets) [Vibe]
- 🛠 F60 "Make it faster" modifier (<15 min constraint) [Vibe]
- ✅ F61 Strictness toggle (only listed ingredients vs assume pantry staples) [Vibe]
- ✅ F62 Recipe URL import (paste any recipe URL, AI reformats it) [Vibe]
- 🛠 F63 Ingredient cost estimate (rough per-serving cost, no live data) [Vibe]
- ✅ F64 "Teach me" verbose recipe mode (explains the why) [Vibe]
- 🛠 F65 Cuisine trend feed (weekly "try this cuisine" suggestion) [Vibe]
- 🛠 F66 Dietary challenge mode (7-day structured programs) [Vibe]
- 🛠 F67 Smart pantry suggestions (proactive "you often cook X, add Y?") [Vibe]
- 🛠 F68 Recipe complexity graph (visualize cookbook by ease/time/cuisine) [Vibe]
- ✅ F69 Cooking history heatmap (GitHub-style contribution graph) [Vibe]
- ✅ F70 AI chef personality toggle (home cook / French chef / street food vendor tone) [Vibe]
- ✅ F71 "Date night" mode (3-course menu from your pantry) [Vibe]
- 🛠 F72 Ingredient-to-cuisine mapper (miso + sesame oil → 8 Japanese dishes) [Vibe]
- 🛠 F73 Recipe video script generation (AI-native future feature) [Vibe]
- ✅ F74 Cooking method selector (sheet pan / one-pot / air fryer / etc.) [Hook]
- ✅ F75 "I'm exhausted" mode (dump-and-wait, 5 min active effort) [Hook]
- ✅ F76 Protein-Max mode (40g+ protein per serving) [Hook]
- ✅ F77 Restaurant recreation (recreate Chipotle / Olive Garden style) [Hook]
- ✅ F78 Spice level slider (Mild / Medium / Hot / Fire) [Vibe]
- ✅ F79 Medical dietary flags (low-sodium / low-FODMAP / diabetes-friendly) [Core]
- ✅ F83 Site-wide "not allergy-aware yet" notice [Core]
- 🛠 F84 Allergy awareness (verified allergen data end to end) [Core]
- 🛠 F92 Public recipe browse by diet and meal type at `/recipes` [Core] — scope reduced by F93

---

## Recommended MVP (Build First)

> Build these 12 features to close the gap between built and launchable v1.

- F30 **Freemium gate + Pro upgrade** — without monetization there's no product
- F31 **Dietary profile** — table stakes; competitors all have it; without it you lose dietary-restricted users immediately
- F33 **Serving size slider** — scaling recipes is a basic cooking need; missing it causes daily friction
- F36 **Nutrition estimate per recipe** — every competing app provides this; absence is conspicuous
- F24 **Recipe regeneration** — "try again" is the most addictive UI primitive in the category; differentiates instantly
- F29 **Cooking mode** — full-screen step-by-step with screen-on; competitors all miss it; high-delight unlock
- F27 **Recipe sharing (public permalink)** — virality mechanism; shared recipes bring new users without paid acquisition
- F32 **Prep time filter** — "I have 20 minutes" is the #1 real-world cooking constraint; generation without it feels arbitrary
- F34 **Cuisine selector** — quick modifier ("make it Thai") dramatically improves relevance and user confidence
- F25 **Ingredient substitution suggestions** — proactively solves the "I don't have X" drop-off moment during generation
- F44 **Pantry inventory** — the shift from "one-off session" to "daily tool"; the key retention unlock
- F37 **Recipe history** — users need to find a recipe they generated 3 days ago; without history the app feels disposable

---

## Mainstream Competitors

| Competitor | Key Strengths | User Complaints | Gap to Exploit |
|------------|--------------|-----------------|----------------|
| **SuperCook** | 11M+ indexed recipes, ingredient-first discovery, entirely free, voice dictation, 20 languages | Database-matching only (no AI generation), stale results, no quality ranking, can't filter by cooking equipment, occasional ingredient hallucination | AI-native generation vs. index lookup — we create novel recipes, not just match to corpus |
| **DishGen** | Strong prompt-to-recipe AI, meal planning, personalized profile, image generation (Pro), recipe sharing | Credits drain fast, no streaming UX, clunky interface, expensive Pro tier ($159/yr), no split-panel design | Streaming split-panel vs. wait-then-show; generation quality per dollar |
| **ChefGPT** | Multi-mode AI (PantryChef/MacrosChef/MealPlanChef), calorie tracking, AmazonFresh integration | Web app deprecated (mobile-only), severely limited free tier (10/mo), too many modes feel gimmicky, no streaming | Web power-user story; we keep our web app; cleaner UX without 6 branded "Chef modes" |
| **Cooklist** | Loyalty card sync auto-imports pantry, barcode scanner, real-time price comparison, expiry tracking | US loyalty programs only (privacy concern), complex setup, not an AI generation tool, steep pricing | We don't need grocery partnerships; ingredient-first AI is cleaner than purchase-history inference |
| **Mealime** | Clean meal planning UI, shopping lists, allergen filtering, family support, nutritional totals | Not ingredient-first — you pick recipes then shop; weak AI personalization; feels dated vs AI-native apps | Ingredient-first workflow is fundamentally different; Mealime is shop-then-cook, we're have-then-cook |

---

## Niche/Vibe Competitors

| Competitor | What Makes Them Different | User Praise | Gap to Exploit |
|------------|--------------------------|-------------|----------------|
| **Crumb** | Voice-first ingredient input, "Try Again" instant regeneration, sustainability framing, mobile-native clean UX | Fast, fun, waste-conscious; voice input feels natural | Mobile-only; no web power-user story; no pantry persistence; no meal planning |
| **PantryCook** | Camera + voice + manual ingredient entry, expiry tracking baked in, kid-friendly filter | All-in-one pantry ecosystem; multi-input flexibility | Unclear pricing; limited web presence; no streaming generation; early-stage polish |
| **RecipeGen AI** | No account required for basic use, minimal friction, clean card output | Low barrier to try | No persistence, no meal planning, no dietary profile; a toy more than a tool |
| **Cookii** | Community remixing — take any recipe and AI-transforms it; ingredient substitution built-in | Creative; social angle; substitution suggestions feel natural | Social network features are a growth trap; their core insight (ingredient substitution) we can absorb |
| **MyAIChef / Be My Chef** | Strong allergen/chronic condition profiles, serving size input at generation time, nutritional breakdown | Good for dietary-restricted users | No pantry state; starts fresh every session; no streaming; no meal planning integration |

---

## Core Product

F01. **Split-panel kitchen at `/kitchen`** [Hook] — Left panel: ingredient list input. Right panel: streaming AI recipe in real time. The primary entry point and the defining UX innovation of the product. Competitors show a loading spinner; we show the recipe forming word by word. (Feasibility: built)

F02. **AI recipe generation (two-model strategy)** [Hook] — claude-sonnet-4-6 for full recipe generation, claude-haiku-4-5 for lightweight per-ingredient comments. Balances quality vs. latency/cost. Streaming via Edge runtime. (Feasibility: built)

F03. **Recipe detail pages** [Core] — Structured recipe view: ingredients list with quantities, numbered steps, estimated prep/cook time, difficulty, nutrition estimate. Schema.org Recipe structured data for SEO. (Feasibility: built)

F04. **Photo-based recipe analysis** [Hook] — POST /api/recipes/analyze-photo — Claude vision identifies ingredients from a fridge/counter photo and generates matching recipes. No pantry manual entry required. (Feasibility: built)

F05. **Recipe modification system** [Sticky] — POST /api/recipes/[id]/modify + one-click toolbar: make it vegan, double servings, simplify for beginners, spice it up, make it faster. Modifications stored as JSON array on Recipe model. (Feasibility: built)

F93. **Reverse ingredient search** [Hook] — `/what-can-i-make`: type what is in your kitchen, get every recipe containing ALL of it, ranked by how few extra ingredients it still needs. Tier 0 is cookable right now. Pantry staples never count as extras. Deterministic SQL over a `RecipeIngredient` join, no AI at query time — AI is reserved for modifiers after a recipe is chosen. Public and usable before signup, which is the funnel. Backed by `src/lib/ingredient-normalize.ts`, which lifts raw-string matching against the canonical corpus from 24.9% to 93.0%. (Feasibility: built)

F94. **Cook this — fork a library recipe** [Sticky] — `POST /api/recipes/[id]/fork` copies a public library recipe into the visitor's own collection, because F05's modifiers are owner-scoped and the 998 library recipes belong to the house account. Without it, "make this vegetarian" on a search result is a 404. Plain copy, no AI; idempotent via `Recipe.forkedFromId` so a second click cannot spend another of the 5 free monthly recipes. (Feasibility: built)

F06. **Saved recipes collection** [Sticky] — /saved page listing every recipe the user has generated and kept, with search and filter. The personal cookbook. (Feasibility: built)

F80. **Save AI variant as new recipe** [Sticky] — POST /api/recipes/[id]/save-variant. The modify stream and ingredient substitutions were ephemeral (client-state only, lost on refresh). A "Save as new recipe" button now forks either into its own persisted Recipe: modifications are re-structured from markdown into the canonical recipe JSON via a cheap Gemini-flash-lite pass; substitutions apply the user's swaps to the stored recipe (no AI). The original is never mutated — it's always a copy. Counts against the free-tier monthly limit like /cook to prevent an unlimited-recipe bypass. Also fixed the modify route's missing action prompts (protein_max, make_vegetarian, change_cuisine) which previously returned "Invalid action." (Feasibility: built)

F07. **Meal planner with weekly slots** [Sticky] — /meal-plan calendar grid. Assign saved recipes to breakfast/lunch/dinner for each day of the week. (Feasibility: built)

F08. **Grocery list sheet** [Sticky] — Auto-generated ingredient list from the active meal plan, rendered as a checklist. Current version aggregates all ingredients. F50 (smart list) will diff against pantry state. (Feasibility: built)

F09. **Recipe search and filtering** [Core] — Full-text search across saved recipes by name, cuisine, dietary tags, or ingredients used. (Feasibility: built)

F24. **Recipe regeneration** [Hook] — One-click "Try again" to get a completely different recipe from the same ingredient set without re-entering anything. The single highest-delight UX unlock in the category — Crumb popularized it on mobile; we bring it to the web kitchen. (Feasibility: Medium — new API call + UI state management)

F25. **Ingredient substitution suggestions** [Hook] — During or after generation, proactively show "you don't have X — use Y instead" inline. Reduces generation abandonment when users are missing one ingredient. Cookii built this as a remix feature; we make it a native part of generation. (Feasibility: Medium — Claude prompt engineering + UI callout component)

F29. **Cooking mode** [Hook] — Full-screen step-by-step recipe view with tap-to-advance, progress indicator, and screen-wake-lock API to prevent the phone from sleeping mid-recipe. Every competitor ships recipe detail but none ship cooking mode. This is a high-delight unlock. (Feasibility: Medium — Wake Lock API + step navigation UI)

F30. **Freemium gate + Pro upgrade** [Hook] — Free tier: N recipe generations per month. Pro: unlimited generations + premium features. Validated by DishGen ($72/yr), ChefGPT ($2.99/mo), and the broader SaaS niche. Required for monetization. (Feasibility: Medium — generation counter + Stripe integration)

F36. **Nutrition estimate per recipe** [Core] — Calories, protein, carbs, fat, fiber per serving calculated by Claude from the ingredient list. Every competitor offers this; absence is conspicuous. Displayed on recipe detail page and in cooking mode. (Feasibility: Low — Claude can estimate from ingredients during generation)

F37. **Recipe history** [Core] — Full paginated archive of every recipe a user has generated, with timestamp, ingredients used, and search. Without history the app feels disposable — users need to recover the recipe they generated 3 days ago. (Feasibility: Low — already stored in DB, needs history page UI)

F86. ✅ **"What's for dinner tonight?"** [Hook] — Hero card at the top of the dashboard whose single button drops the user straight into `/kitchen?tonight=1`, pre-armed and ready to generate. Paired with a structural simplification of the kitchen panel: every mode toggle now lives behind one collapsed "Options" disclosure, so the panel opens as one obvious action instead of a wall of switches. The app's answer to "I don't want to configure anything, just tell me what to cook." Built: `tonight-card`/`tonight-generate` on the dashboard, `kitchen-options-toggle` disclosure in `kitchen-panel.tsx` (F86 collapsed the previously always-visible Strict / Exhausted / Protein-Max / Teach-me pills into it), `?tonight=1` focuses the composer without firing an AI call.

---

## Differentiators

F26. 💤 **Expiry-first mode** [Hook] — Flag ingredients expiring soon and tell Claude to prioritize using them. "Spinach expires tomorrow — generate a recipe that uses it up." Emotionally resonant; reduces household food waste guilt. Built: `expiresAt DateTime?` on PantryItem, PATCH /api/user/pantry/[id] to set expiry, expiry badges (🔴 ≤3d, 🟡 ≤7d) on pantry page + kitchen panel, expiry-first toggle button in kitchen panel elevates expiring items and injects context into the AI system prompt, amber nav badge on Pantry link when items are expiring within 7 days. — postponed 2026-08-20: pantry UI shelved

F27. ✅ **Recipe sharing (public permalink)** [Hook] — Every saved recipe gets a public URL. Share to Twitter/Instagram/iMessage. Virality mechanism: each shared recipe is an ad for ingredientbot. No other ingredient-first AI app has a shareable recipe URL that doesn't require signup to view. Built: `isPublic` + `publicSlug` on Recipe model, POST/DELETE `/api/recipes/[id]/share`, public `/r/[slug]` page (no auth, OG metadata), `ShareRecipeButton` component on saved recipe cards.

F28. ✅ **Leftover optimizer mode** [Hook] — "I have leftover roast chicken from last night plus these pantry items — what do I make?" Explicit "leftovers" framing changes the generation prompt to prioritize using yesterday's remainder before it goes off. Built: toggle button in kitchen (orange/amber indicator when active), "What's left over?" textarea appears when enabled, `leftovers` param injected into both generate and cook AI system prompts with LEFTOVER MODE instruction.

F31. **Dietary profile (persistent)** [Core] — Store dietary restrictions, allergies, and preferences on the user account. Applied to every generation so users never have to repeat "I'm vegan" or "no nuts." Table stakes for all competitors; absence immediately alienates dietary-restricted users. Built: DietaryProfile model (restrictions[], cuisinePrefs[], dislikedIngredients[]), PATCH/GET /api/user/dietary, DietaryProfileSection on /settings, injected into both generate and cook AI system prompts.

F42. ✅ **Dark mode** [Core] — System-aware dark/light mode via next-themes. ThemeProvider wraps the app via `src/components/providers.tsx`. ThemeToggle (Sun/Moon) sits in the nav sidebar footer and the mobile top bar. Full dark CSS variable set in globals.css (oklch dark palette). All UI components use Tailwind semantic color tokens (bg-background, text-foreground, etc.) so dark mode works without per-component overrides.

F43. ✅ **PWA / offline saved recipes** [Core] — Manual service worker (public/sw.js) with three caching strategies: cache-first for /api/user/pantry and /api/recipes/* (enables offline viewing), network-first for navigation with fallback to /offline page, stale-while-revalidate for static assets. manifest.json at /public/manifest.json (name, icons, theme_color, display: standalone, start_url: /kitchen). SwRegister client component auto-registers the SW. PwaInstallPrompt component listens for `beforeinstallprompt` and shows a bottom-sheet banner. Root layout gets manifest link, theme-color meta tag, and apple-touch-icon via Next.js metadata API.

F44. 💤 **Pantry inventory (persistent)** [Sticky] — A managed list of what's in your kitchen that persists between sessions. The kitchen page pre-fills from your pantry; you add/remove items as you shop and cook. This shifts ingredientbot from a "one-off session" tool to a "daily cooking OS." Built: PantryItem model (userId, ingredient, addedAt), GET/POST /api/user/pantry, DELETE /api/user/pantry/[id], /pantry management page, pantry panel in kitchen with per-session toggle (include/exclude each item), pantry items merged with typed ingredients for AI generation. — postponed 2026-08-20: pantry UI shelved

F55. ✅ **Voice input for ingredients** [Vibe] — Web Speech API: tap a mic button, speak your ingredients naturally. "chicken, garlic, some leftover rice, and I think I have coconut milk." Hands-free pantry scanning is especially valuable on mobile when your hands are full. Crumb built this on mobile; we bring it to the web. Built: mic button next to ingredient input, `SpeechRecognition`/`webkitSpeechRecognition` with transcript appended to input, pulsing red recording indicator, graceful hidden fallback when browser unsupported.

F61. ✅ **Strictness toggle** [Vibe] — Two modes: Strict (only use exactly what I listed) vs. Flexible (assume user has common staples: oil, salt, pepper, garlic, onion). Solves a real frustration — users who list "chicken and vegetables" and get a recipe requiring 12 more ingredients. Built: "Strict ingredients only" toggle in kitchen Generation modes section (purple indicator), STRICT MODE injected into both generate and cook prompts.

F64. ✅ **"Teach me" verbose recipe mode** [Vibe] — Optional mode where Claude explains the why behind each step. "Why do you sear the chicken before braising? Because..." Differentiates ingredientbot as an educational kitchen companion, not just a recipe vending machine. Built: "Teach me mode" toggle in kitchen Generation modes section (blue indicator), TEACH ME MODE injected into both generate and cook prompts; cook prompt requests "Why:" annotations after each step.

F74. ✅ **Cooking method selector** [Hook] — Equipment-constrained generation. Dropdown beside cuisine with options: Any / Sheet Pan / One-Pot / Air Fryer / Slow Cooker / Instant Pot / Microwave Only / No Stove. Solves "I only have an air fryer in this Airbnb" and "my stove is broken" scenarios that competitors ignore. Persists to kitchen prefs so repeat visitors don't re-select. Context injected into both generate and cook prompts. Built: `cookingMethod` string on User (default "any"), `<Select>` next to Difficulty, PATCH /api/user/kitchen-prefs accepts `cookingMethod`, 7 method-specific system-prompt blocks in generate and cook routes.

F75. ✅ **"I'm exhausted" mode** [Hook] — Toggle that tells Claude the user has ~5 minutes of active cooking effort. Prefers dump-and-wait, one-step, or passive-cook recipes. Solves the most emotionally-loaded cooking moment: "I'm too tired to cook but need dinner." Session-only; no persistence because exhaustion is transient. Injected into generate and cook prompts. Built: Bed icon toggle in Generation modes section, `exhaustedMode` boolean passed in both payloads, EXHAUSTED MODE system prompt block.

F76. ✅ **Protein-Max mode** [Hook] — Toggle that forces each serving to contain ≥40g protein. Targets fitness/gym users who macro-track. Prioritizes chicken, beef, eggs, Greek yogurt, cottage cheese, tofu, tempeh, legumes. Protein grams displayed prominently. Session-only. Built: Dumbbell icon toggle in Generation modes section (red indicator), `proteinMax` boolean in both payloads, PROTEIN-MAX MODE system prompt block.

F77. ✅ **Restaurant recreation** [Hook] — Free-text field: "Recreate like Chipotle, Olive Garden…". Claude reproduces a restaurant's signature flavor profile using pantry ingredients. High emotional resonance — users frequently crave specific restaurant dishes and can't afford/access them. Session-only (different restaurant each time). Injected into generate and cook prompts. Built: `<Input>` below Cuisine selector with 120-char limit, server re-trims input and slices to 120 chars, RESTAURANT RECREATION system prompt block.

F79. ✅ **Medical dietary flags** [Core] — Three bool fields on the dietary profile: low-sodium, low-FODMAP, diabetes-friendly. Rendered as a "Medical" subsection in the dietary profile page with a clear disclaimer: "general AI-generated guidelines — not medical advice. Consult your doctor for serious conditions." Injected into generate and cook prompts as always-on constraints when enabled. Expands the dietary-restricted audience beyond basic allergens to users managing chronic conditions. Built: `lowSodium`/`lowFodmap`/`diabetesFriendly` booleans on DietaryProfile (migration `20260422000000_add_medical_dietary_fields`), three shadcn `<Checkbox>` inputs in DietaryProfileSection, disclaimer copy, GET/PATCH /api/user/dietary accepts/returns the three fields, system-prompt profile block appends each enabled guideline.

F87. ✅ **Palate profile** [Sticky] — A taste profile the app *derives* rather than asks for: loved flavours, avoided ingredients, and top cuisines computed from ratings (≥4 positive, ≤2 negative), repeat-cook frequency, recipe modifications (an ingredient removed is a dislike signal), and F88 cook outcomes. Recomputed lazily on generation when older than 24h — deliberately no cron. Injected into the generate and cook prompts *below* dietary restrictions, because an allergy is not a taste, and folded into the generation cache key so one user never receives another's cached recipe. The longer you cook, the more the app sounds like it knows you. Built: `PalateProfile` model (migration `20260820000000_sprint_palate_profile_and_cook_feedback`), pure `computePalate()` in `src/lib/palate.ts` with unit tests, `GET`/`DELETE /api/user/palate`, read-only `palate-profile-card` with reset in Settings.

F88. ✅ **Post-cook loop** [Sticky] — After logging "cooked this", a one-tap outcome prompt (great / okay / failed) with an optional note. The outcome persists before any AI call, then a single broker call returns a short, concrete "next time…" tip pinned to the recipe. On AI failure the outcome is still saved and the UI says so — never a fabricated tip. Closes the loop that turns a generator into a cooking companion, and feeds F87. Built: `outcome`/`note`/`aiTip` on `RecipeCompletion`, `POST /api/recipes/[id]/cook-feedback` (ownership derived from the session and the URL, never the body), `cook-outcome-*` buttons, `recipe-ai-tip` card.

F89. ✅ **Voice sous-chef** [Hook] — Hands-free Q&A inside cooking mode: a mic button (with a text input fallback wherever `SpeechRecognition` is missing) sends the question plus the recipe and the *current step index* to a streaming broker route; the answer streams into a bottom sheet and `speechSynthesis` reads it aloud, toggleable and on by default. Five exchanges kept client-side, nothing persisted. Failure copy is deliberately honest — the model is told to say it doesn't know rather than guess, because a confidently wrong answer here means someone undercooks chicken. Built: `POST /api/recipes/[id]/sous-chef` (SSE, ownership-checked, `priority: 'interactive'`), `src/components/kitchen/sous-chef.tsx`, `sous-chef-mic`/`sous-chef-input`/`sous-chef-answer`.

F90. ✅ **Meal timing orchestrator** [Vibe] — Select 2–3 recipes from one day of the meal plan and get a single interleaved timeline: every step from every dish, ordered, with minute offsets and tickable checkboxes. Solves the actual hard part of cooking a multi-dish meal, which is sequencing, not recipes. Client-cached only — no schema change, nothing persisted. Built: `POST /api/meal-plan/orchestrate` (one ownership-scoped `findMany`, structured output via a required array rather than `z.record()`, which breaks structured output on this model), `orchestrate-button`/`orchestrate-timeline` in the meal planner.

---

## Growth & Retention

✅ F33. **Serving size slider** [Core] — [ENHANCE: src/components/recipe/recipe-detail-client.tsx] 1–12 servings; all ingredient quantities scale proportionally. Basic expectation of any recipe app; missing it creates daily friction. Slider UI component exists (src/components/ui/slider.tsx) and servings display is present in recipe-detail-client.tsx, but no live scaling logic is wired up. (Feasibility: Low — math on ingredient quantities, UI slider)

✅ F45. **Weekly meal plan email digest** [Sticky] — Monday morning email summarizing the week's planned meals from the meal planner. Brings users back to the app to check or adjust. The welcome drip (F15) is already built; this is a new recurring cron. (Feasibility: Low — new cron + email template, drip infrastructure already exists)

✅ F47. **Recipe completion history + streak** [Sticky] — "You've cooked 12 new recipes this month" with a streak count for consecutive days cooked. Gamified habit tracking; the GitHub contribution graph for cooking. Drives daily app opens. (Feasibility: Medium — completion tracking model + streak calculation)

F48. **Nutritional summary over time** [Sticky] — Weekly and monthly roll-up of nutrition data from completed recipes in the meal planner. "This week you averaged 2,100 kcal/day." Value compounds over time — users who see their patterns stay longer. (Feasibility: Medium — requires F36 + F41 first)

F49. **Family profile (multi-eater)** [Sticky] — Multiple dietary profiles in one account. "Generate one dinner that works for a vegan adult and a picky 7-year-old." The household cooking use case is underserved by every competitor except Mealime (and Mealime doesn't do AI generation). (Feasibility: Medium — user profile schema extension)

✅ F51. **Recipe rating (personal 1–5 stars)** [Sticky] — Rate saved recipes; "Your favorites" auto-surfaces top-rated recipes. Simple feedback loop that makes the cookbook more useful over time. (Feasibility: Low — rating field on Recipe model + UI)

✅ F81. **Public recipe browse by cuisine** [Core] — `/recipes` server-rendered browse page for all publicly shared recipes (F27), sectioned by cuisine with per-cuisine "view all" filtering via `?cuisine=`. Fixes the orphan-page problem: hundreds of `/r/[slug]` pages had zero internal links. Each public recipe page also gets a "More {cuisine} recipes" cross-link strip (one query, 4 cards). Linked from the homepage nav/footer and added to the sitemap. Two fixed queries (groupBy + one capped findMany) regardless of cuisine count — no N+1. (Feasibility: built)

✅ F82. **Ingredient glossary** [Core] — `/ingredients` grouped, client-searchable index plus `/ingredients/[slug]` detail pages rendering the Ingredient reference corpus: description, storage, seasonality, allergen profile, hidden sources, cross-contamination, and substitutions (allergen-adjacent sections sit next to the compact allergen disclaimer). Mirrors the `/r/[slug]` public-page patterns (generateMetadata, canonical, ISR) and both routes are in the sitemap and middleware public whitelist. Gives the 364-row Ingredient seeder a public surface. (Feasibility: built)

✅ F83. **Site-wide "not allergy-aware yet" notice** [Core] — `AllergyAwarenessNotice` renders at the bottom of every page (all public pages, the auth shell, and inside the `(app)` scroll container) stating plainly that IngredientBot is not allergy-aware, that dietary filters are not a safety feature, and that full allergy awareness is planned. Distinct from the existing contextual `AllergenDisclaimer`, which qualifies a specific recipe or filter — this one is the standing product-level position, so a user who never opens a recipe still sees it. Removed when F84 ships. (Feasibility: built)

🛠 F84. **Allergy awareness** [Core] — Make allergen handling a real, verified capability rather than a best-effort AI filter: authoritative per-ingredient allergen data (with hidden sources and cross-contamination flags) as the source of truth, a hard post-generation check that rejects any recipe containing a flagged allergen instead of relying on the prompt, allergen surfacing on every recipe surface, and an explicit confidence/provenance statement per claim. Only when that chain holds end to end does F83's notice come down. Until then the honest position is that the site is not allergy-aware. (Feasibility: High — the constraint is data provenance and verification, not model capability)

✅ F85. **Allergen reference glossary** [Core] — `/allergens` index plus `/allergens/[slug]` detail pages for the 15 canonical FDA-9/EU-14 allergens (src/lib/allergens.ts vocabulary): regulatory status, alternate label names, commonly hidden sources, cross-reactivity, and practical dining-out guidance, cross-linked into `/ingredients/[slug]` via `Ingredient.allergenProfile`. Highest-liability content on the site — three-state language only (never "free from"), no medical thresholds or severity claims, full `AllergenDisclaimer` renders on both the index and every detail page, and rows land `published: false` on create so nothing is public until an editor reviews it (Ingredient has no such gate; this table deliberately does). Generated exclusively via `scripts/seed-allergens-ai.ts` + `verifyAllergenReference()` in `scripts/lib/allergen-verify.ts`, forced onto the paid Azure frontier model with no free-lane fallback — `requireVerifierEnv()` throws rather than degrading silently. Feeds toward F84 but does not complete it: this is the reference-content half, not the post-generation allergen-rejection check. Seeder is `--dry-run`-verified only; no AI has been run against it yet. (Feasibility: built)

F52. **Referral program** [Sticky] — Share a link; both user and referee get bonus recipe credits. Standard referral loop. DishGen lets users earn credits via social shares; we do it via direct referral. Portfolio referral system pattern already established. (Feasibility: Medium — referral model already in portfolio pattern)

🛠 F92. **Public recipe browse by diet and meal type** [Core] — **Scope reduced by F93 (2026-09-02), not superseded.** F93 now derives vegetarian filtering from the ingredient join, which solves the tag-vocabulary problem this entry called its real work — but only for interactive search. F92's remaining and still-unmet purpose is the INDEXABLE landing pages (`/recipes?tag=vegan`), which F93's client-driven route deliberately cannot provide. Build it for the SEO surface, and take the diet filter from the ingredient join rather than the tags. Original note follows. — Cuisine is currently the only axis into a 998-recipe public library, which leaves the highest-intent searches ("vegan dinner recipes", "gluten-free desserts") with no landing page. The tag data to support it already exists on every recipe: gluten-free 157, vegetarian 140, vegan 71, dairy-free 43, appetizer 89, soup 69, side dish 65, dessert 61, breakfast 54. Adds `?tag=` filtering alongside `?cuisine=` on `/recipes`, restricted to a curated ~12-tag allowlist, plus tag sections on the overview and sitemap entries per tag. Two prerequisites: normalize the 1,763-tag long tail against a controlled vocabulary at seed time (same stamp-don't-trust fix the cuisine label just got), and **no allergen-absence tags** — "nut-free" would contradict the three-state allergen rule, since the underlying data is a single unverified model annotation. (Feasibility: Low — mirrors the existing F81 cuisine pattern; the tag vocabulary is the real work)

✅ F53. **Budget mode** [Sticky] — Prefer ingredient combinations that are cheaper at typical grocery prices. "I want to keep this meal under $8." Cost-of-living anxiety is real; this positioning resonates with budget-conscious users who cook at home to save money. (Feasibility: Low — Claude prompt modifier, no live pricing data needed for rough guidance)

---

## Admin & Ops

F10. **Dashboard** [Core] — /dashboard landing after login: quick stats, recent recipes, meal plan preview, kitchen shortcut. (Feasibility: built)

F11. **Settings page** [Core] — /settings: profile info, dietary profile (F31), notification prefs, email change, sign out all devices, delete account. (Feasibility: built — dietary profile not yet added)

F12. **Admin panel** [Core] — /admin: user management, audit log viewer, scripts runner, AI debug (raw prompt/response inspection). (Feasibility: built)

F13. **Auth** [Core] — Credentials-only public signup, email verification, password reset. (Feasibility: built)

F16. **Rate limiting on AI endpoints** [Core] — Prevents abuse of expensive claude-sonnet API calls. Per-IP and per-user limits. (Feasibility: built)

F21. **Audit logging** [Core] — AuditLog model records key security events: login, signup, password reset, email change. (Feasibility: built)

F22. **Health check API** [Core] — GET /api/health returns DB connectivity and uptime. (Feasibility: built)

F23. **Sitemap + robots.txt + OpenGraph image** [Core] — Static sitemap for public pages; custom OG image for social sharing; robots.txt. (Feasibility: built)

- ✅ F91. **Password complexity policy + admin-forced password change** [Core] — Server-authoritative `passwordSchema`/`validatePassword()` (12–128 chars, mixed case, digit, symbol, deny-list, no email/name embedding, no repeated/sequential runs) enforced at signup, reset-password, and change-password; live checklist + strength meter on every password form. Admin can flag any user "Require password change" from `/admin/users`, which forces `/change-password` on next authenticated request via the `(app)`/`(admin)` layouts. (Feasibility: built)

F95. ✅ **Report an error form** [Core] — Public `/report` page, linked as "Report an error" from every public footer and the app footer (carries the current page via `?from=`). Anyone, signed in or not, flags wrong allergen/ingredient/recipe content or a broken feature; the page says plainly that wrong allergen data is the top priority and a person checks every report. Rate-limited per IP, honeypot-protected, stored as `ErrorReport` rows and emailed to `ADMIN_EMAIL`. No AI processing of reports, by design. Admins triage at `/admin/reports` (filter by status/kind, set status, internal note). Reachable by unverified accounts; stays behind the coming-soon gate like every page. (Feasibility: built)

---

## Nice-to-Haves

✅ F32. **Prep time filter** [Core] — [ENHANCE: src/app/kitchen/page.tsx] "I have 20 minutes" constrains generation to quick recipes. Most common cooking constraint after dietary restrictions. (Feasibility: Low — prompt modifier + UI toggle)

✅ F34. **Cuisine selector** [Core] — "Make it Thai / Italian / Mexican" prefix. Quick modifier that dramatically improves relevance and gives users agency over generation direction. (Feasibility: Low — prompt modifier + UI dropdown)

✅ F35. **Difficulty selector** [Core] — Beginner / Intermediate / Advanced. Beginners abandon complex recipes; this gates appropriate generation from the start. (Feasibility: Low — prompt modifier)

✅ F54. **"Impress me" zero-input mode** [Vibe] — No ingredients entered; Claude picks seasonal/interesting ingredients and generates a recipe. Curiosity-driven discovery; good for users who want inspiration rather than pantry-clearance. (Feasibility: Low — empty-pantry prompt variant)

F57. **Recipe card PDF export** [Vibe] — [ENHANCE: src/components/recipe/print-recipe-view.tsx] Generate a beautifully formatted PDF of a recipe card for offline printing and sharing. A browser "Print / Save PDF" button already exists in print-recipe-view.tsx; a true PDF export (e.g. via a server-side PDF library) is not yet implemented. (Feasibility: Small — server-side PDF generation or print stylesheet polish)

F58. **Weekly meal themes** [Vibe] — "Taco Tuesday, Pasta Wednesday, Stir-Fry Thursday" — AI generates a themed week plan using your pantry. Makes meal planning feel fun rather than administrative. (Feasibility: Low — meal planner prompt variant)

✅ F62. **Recipe URL import** [Vibe] — Paste any recipe URL; Claude scrapes and reformats it into the cookbook. Helps users centralize all their recipes in one place. (Feasibility: Medium — Jina/scraper + Claude parsing)

F65. **Cuisine trend feed** [Vibe] — Weekly "try this cuisine" suggestion on the dashboard. Low-effort discovery nudge; keeps the app from feeling like a static utility. (Feasibility: Low — curated or Claude-generated weekly card)

✅ F69. **Cooking history heatmap** [Vibe] — GitHub contribution-graph style visualization of "days cooked" on the dashboard. Gamified habit tracking visual; high engagement for habitual cookers. (Feasibility: Low — date-based query on completion events + SVG grid render)

✅ F70. **AI chef personality toggle** [Vibe] — Friendly home cook / strict French chef / street food vendor. System prompt variant changes tone and vocabulary of all generated recipes. Cheap to build, high delight. (Feasibility: Low — system prompt variant selection)

✅ F71. **"Date night" 3-course mode** [Vibe] — From your pantry, generate a full 3-course menu: starter, main, dessert. A high-emotion cooking moment; great for viral sharing (F27). (Feasibility: Low — structured multi-recipe generation prompt)

F78. ✅ **Spice level slider** [Vibe] — 4-stop slider (Mild / Medium / Hot / Fire) with a flame icon. Calibrates heat across any cuisine — "Thai but mild for the kids" or "Mexican but fire". Persists to kitchen prefs so chili-sensitive users don't get repeatedly surprised. Always injected into generation prompt even at Mild (so the AI knows to restrain itself). Fills the gap between binary "spicy/not spicy" tags on most apps. Built: `spiceLevel` integer 0..3 on User (default 0), shadcn `<Slider>` in kitchen panel with Flame icon + 4 stop labels, PATCH /api/user/kitchen-prefs accepts `spiceLevel`, SPICE LEVEL system prompt block always emitted.

---

## ❌ Traps

- **Grocery e-commerce / store integration** — Cooklist's moat; supply chain partnerships with zero margin for an indie app
- **Grocery loyalty card sync** — US-only, requires partnerships, major privacy concern in user research
- **Meal kit delivery integration** — Logistics and fulfillment; not a software problem
- **Building a recipe social network** — AllRecipes/Cookpad own this; requires years of UGC to matter; community remix features are a trap
- **Smart kitchen device integration** — SideChef's partnership moat; not buildable without hardware APIs
- **AI-generated recipe images for every recipe** — DishGen Pro charges $159/yr partly for this; generation cost is too high for a per-recipe feature
- **Cocktail / wine pairing modes** — Different use case; ChefGPT's gimmick; dilutes the pantry-to-meal focus

