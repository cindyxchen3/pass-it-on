# Copilot instructions for Pass It On

Pass It On is an opportunity exchange **for Stanford students**. A student pastes an internship,
fellowship or startup role they can't take; the site reads it, posts it, and unlocks matches
for them; they share it or nominate a friend. The goal is a board that fills itself because
students post, not because we add listings.

**Read `docs/VISION.md` before making any product, design or architecture change.** It is the
source of truth for the product, the look, the rules, and the backlog.

## Stack and layout
- Next.js 14 App Router, used only for API routes in `app/api/*`. `/` is rewritten to `public/index.html`.
- The browser app is vanilla JS in `public/app.js` (state object `S`, functions that return HTML
  strings, one delegated click/input handler). Styles are in `public/index.html`.
- Supabase Postgres, one table `docs(col, id, owner, data jsonb)`. Server access only via the
  service_role key. `lib/db.ts` falls back to in-memory storage when no keys are set.
- Server logic in `lib/`: `validate.ts` (all write rules), `session.ts` (anonymous cookie),
  `ai.ts` (Claude prompts and calls), `ratelimit.ts`, `vocab.ts`.
- Optional Claude calls run only on the server. The app must work with no AI key.

## Non-negotiables
1. **No log in, no accounts, no required name or email.** Identity is a signed anonymous cookie.
2. **No review step** after pasting a listing. Pasting then tapping "Pass it on" posts it.
3. **No name field anywhere.** Posters are credited by role, e.g. "a Stanford co-term".
4. The server never trusts an id or owner from the request. Stamp the cookie's uid on records.
5. **All validation lives on the server** (`lib/validate.ts`). Add a test for every new rule.
6. Escape every dynamic string with `esc()` in the browser. Links must be `https`.
7. Never expose `SUPABASE_SERVICE_ROLE_KEY` or `ANTHROPIC_API_KEY` to the browser, logs or commits.
8. Interests and citizenship stay on the device (localStorage). Don't send them to the server.
9. Do not claim or imply Stanford affiliation. Keep the footer disclaimer.
10. Never invent listings, deadlines, pay or eligibility. Unknown stays unknown.
11. Keep `lib/vocab.ts` and the constants at the top of `public/app.js` in sync.
12. Matching is the reward for posting. Do not add an "eligible for me" filter to the Board, and
    do not show titles or links for locked matches.

## Design rules (details in VISION.md section 8)
- Brand: Stanford cardinal red `#8C1515` and Palo Alto green `#175E54` on a cool grey page
  (`#EFEFF1`), white cards, ink `#26272E`. Dark mode tokens exist. Use CSS variables only.
- Fonts: Bricolage Grotesque (display) and Public Sans (body). Small, modest headlines so the
  paste box stays above the fold.
- The **rubber stamp** is the one memorable element: REJECTED (red) and PASSED ON (green, with a
  one-time "thunk" animation that respects `prefers-reduced-motion`).
- No gradients, decorative shadows, all-caps labels, eyebrow text, or middle-dot meta strings.
- Sentence case, plain verbs, specific nouns. Buttons name the action. Errors say how to fix it.
- Accessibility: visible focus ring, `aria-pressed` on toggle chips, `aria-live` on toasts, 44px
  touch targets, works at 360px width.

## Behavior to preserve
- 2 free matches; +3 for a first post, +2 per later post, +1 per confirmation (max 5), +2 when a
  friend claims, +3 when that friend then posts.
- Scopes: Near Stanford (default), Whole Bay Area, Everywhere. Past-deadline listings never match.
- Teams via `#ref-<slug>`: 3 points per listing, 2 per claimed nomination, 1 per member. A
  member's team is set once.
- Routes are plain hashes: `#pass` (default), `#foryou`, `#board`, `#bounties`, `#mine`,
  `#experiment`, `#l-<id>`, `#nom-<id>`, `#ref-<slug>`.

## Before you open a pull request
```
npm run build
ADMIN_KEY=testadmin npm start                # in one terminal, fresh start, no Supabase keys
BASE_URL=http://localhost:3000 npm run test:api    # 35 checks must pass
BASE_URL=http://localhost:3000 npm run test:e2e    # 18 checks must pass (restart server first)
```
Check UI changes at 360px, in light and dark mode, with the keyboard only.

## Good first tasks
Privacy and terms page; admin moderation page; paste-a-link (server-side fetch and prefill);
server-rendered `/l/[id]` with Open Graph tags; real-device mobile pass; Upstash rate limiting.
