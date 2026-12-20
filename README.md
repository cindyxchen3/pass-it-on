# Pass It On

An opportunity exchange for Stanford students. Paste an internship or fellowship you
can't take, get matches near campus, and pass the rest to friends. **No log in.**

- Next.js 14 (API routes) + Supabase (database) + optional Claude (reads listings)
- The app itself is a static page in `public/` (`index.html` + `app.js`)
- Free to run: Supabase and Vercel both have free tiers

Product vision, design system, rules and backlog: **`docs/VISION.md`**. GitHub Copilot reads
`.github/copilot-instructions.md` automatically.

---

## Put it online (about 20 minutes, no coding)

You need three free accounts: **GitHub**, **Supabase**, **Vercel**. Do them in this order.

### 1. Create the database (Supabase)
1. Go to supabase.com, sign up, click **New project**. Pick any name and a strong
   database password (save it). Choose the region closest to California.
2. When it finishes loading, open **SQL Editor > New query**.
3. Open `supabase/schema.sql` from this folder, copy everything, paste it in, click **Run**.
   You should see "Success".
4. Open **Project Settings > API**. Copy two things:
   - **Project URL** (looks like `https://abcd1234.supabase.co`)
   - **service_role** key (click "Reveal"). This is a secret. Never share it or put it in
     the browser code. It only goes into Vercel in step 3.

### 2. Put the code on GitHub
1. Go to github.com, sign up, click **New repository**. Name it `pass-it-on`. Keep it **Private**.
2. Click **uploading an existing file**, then drag in everything inside this folder
   (the folders `app`, `lib`, `public`, `supabase`, `tests` and the loose files like
   `package.json`). Click **Commit changes**.

### 3. Publish it (Vercel)
1. Go to vercel.com, sign up with your GitHub account, click **Add New > Project**,
   and import `pass-it-on`.
2. Before clicking Deploy, open **Environment Variables** and add:

   | Name | Value | Required |
   |---|---|---|
   | `SUPABASE_URL` | the Project URL from step 1 | yes |
   | `SUPABASE_SERVICE_ROLE_KEY` | the service_role key from step 1 | yes |
   | `ANTHROPIC_API_KEY` | from console.anthropic.com (this costs money, a few cents per 100 listings) | no |
   | `ADMIN_KEY` | any long random password, used to delete spam | recommended |

3. Click **Deploy**. In about a minute you get a link like `pass-it-on.vercel.app`.
   Open it, post a listing, and check that it shows up in Supabase under **Table Editor > docs**.

Without `ANTHROPIC_API_KEY` the app still works. Listings are read by built-in rules
instead of Claude.

### 4. Your own web address (optional)
Buy a domain anywhere (about $12/year), then in Vercel open your project, **Settings >
Domains**, and follow the prompts.

---

## Run it on your computer
```
npm install
npm run dev        # http://localhost:3000
```
With no Supabase keys it stores data in memory (resets when you stop it), so you can try
everything immediately. Copy `.env.example` to `.env.local` to connect a real database.

## Tests
Start the app in one terminal, then in another:
```
npm run build && ADMIN_KEY=testadmin npm start
BASE_URL=http://localhost:3000 npm run test:api    # 35 security + rules checks
BASE_URL=http://localhost:3000 npm run test:e2e    # two browsers play out the viral loop
```
Run the tests against a fresh start with no Supabase keys set, since they expect an empty database.

---

## Moderation (deleting spam)
Anyone can post, so you need a way to remove bad listings. Set `ADMIN_KEY`, then:
```
curl -X POST https://YOUR-SITE/api/admin \
  -H "x-admin-key: YOUR_ADMIN_KEY" -H "content-type: application/json" \
  -d '{"col":"opps","id":"o-abc123"}'
```
Find the `id` in Supabase's Table Editor (`docs` table, `col` = `opps`) or in the browser's
network tab. Check the site daily during launch week.

## How it works
- **No log in.** The first visit gets a random anonymous id in a signed, httpOnly cookie.
  The server only trusts that cookie, never an id sent by the browser.
- **One table.** Everything is a JSON record in `docs(col, id, owner, data)`. Row level
  security is on with no policies, so only the server (service_role key) can touch it.
- **Server-side rules** (`lib/validate.ts`): create-only listings, you can only vote and
  click as yourself, only someone other than the sender can claim an invite, and every
  field is length-limited and checked against allowed values. Links must be https.
- **Live updates** are a refresh every 20 seconds and whenever the tab regains focus.
- **Claude** (`lib/ai.ts`) runs only on the server. The prompts live there, so nobody can
  use your key as a free chatbot. Limits: 20 AI calls per person per hour.
- **Privacy:** the server never receives interests or citizenship. They stay in the
  browser. Public records carry only the anonymous id and the "a Stanford co-term" label.

## Editing the listings
The starter listings are plain data at the top of `public/app.js` (`STANFORD`, `YCS`, `VCS`,
`LOCAL`, `NATIONAL`). Edit, commit, and Vercel redeploys. Gathered Dec 19, 2026 from public
Stanford, YC and venture firm pages and internship trackers. **Deadlines change. Re-check
them before launch and each term.**

## Things to know before launch
- **Abuse limits are best-effort.** The rate limiter is in memory per server instance, so
  it slows spam but isn't airtight. If you get a flood, add Upstash Redis or Vercel's WAF.
- **Clearing cookies makes a new anonymous person.** Teams and impact counts can be
  gamed by a determined person. That's the trade-off of no log in.
- **Stanford's name.** The site says it is not affiliated with Stanford. Check Stanford's
  rules on using its name and colors before promoting it widely. Stanford student orgs can
  have their own guidelines.
- **Privacy page.** Add a short privacy and terms page before launch (one cookie, no
  accounts, what's public). Not included.
- Scale: the app loads every record on each refresh. That's fine for a few thousand
  listings and clicks. Past that, add pagination.
