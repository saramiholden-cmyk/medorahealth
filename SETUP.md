# MediGuide — Setup & Deployment

This is the independent rebuild of MediGuide. No more base44 — you own everything.

## What's inside

- **`src/`** — the React app (pages, components, styles). Same as before.
- **`src/api/medicineDB.js`** — your medicine database. Edit this file to add/remove medicines.
- **`api/llm.js`** — a serverless function that talks to Claude on the server, so your API key stays secret.
- **`package.json`** — dependencies (no more base44).

## Run it locally

You need [Node.js](https://nodejs.org) version 18 or newer installed.

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser. Everything works except the AI features (Scan, Interactions, Dosage Calculator, AI lookup) — those need an API key. See the next section.

## Get a Claude API key (free)

1. Go to [console.anthropic.com](https://console.anthropic.com) and sign up.
2. Click **API Keys** in the sidebar and create a new key. Copy it — it starts with `sk-ant-`.
3. New accounts get free credit, enough for thousands of AI lookups for this app.

## Test AI features locally

Create a file named `.env.local` in the project root (same folder as `package.json`):

```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

Then run the app with the Vercel CLI (which knows how to run serverless functions locally):

```bash
npm install -g vercel
vercel dev
```

Open the URL it prints (usually `http://localhost:3000`).

> If you only run `npm run dev`, the AI features won't work because there's no server running `api/llm.js`. That's normal — they'll work once deployed.

## Deploy to the web (free)

### One-time setup

1. **Create a GitHub account** at [github.com](https://github.com) if you don't have one.
2. **Make a new repository** (call it `mediguide`), don't initialize it with anything.
3. **Push your code:**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR-USERNAME/mediguide.git
   git push -u origin main
   ```

4. **Go to [vercel.com](https://vercel.com)** and sign in with GitHub.
5. Click **Add New → Project**, find your `mediguide` repo, and click Import.
6. Before clicking Deploy, expand **Environment Variables** and add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: your `sk-ant-...` key
7. Click **Deploy**. Wait ~1 minute.

You'll get a URL like `mediguide-xyz.vercel.app`. That's your live app.

### Every time you change something

```bash
git add .
git commit -m "What I changed"
git push
```

Vercel auto-deploys within ~30 seconds. No clicking required.

### Custom domain (optional, ~$12/year)

1. Buy a domain at [Namecheap](https://namecheap.com), [Cloudflare](https://cloudflare.com), or wherever.
2. In Vercel: project → Settings → Domains → Add. Follow the instructions.

## How to add or edit medicines

Open `src/api/medicineDB.js` in any text editor (VS Code is free and excellent). It's a JavaScript array of medicines. Copy an existing entry as a template, change the fields, save the file. Commit and push — your site updates automatically.

Each medicine needs:
- `id` (unique, like `m-007`)
- `name_de` and `name_en`
- `category` (one of: Schmerzmittel, Erkältung, Magen-Darm, Allergie, Fieber, Vitamine, Antibiotika, Sonstiges)
- `description_de`, `description_en`
- `usage_de`, `usage_en`
- `warnings_de`, `warnings_en`
- `age_groups` (array — see existing entries)

## What changed from the base44 version

| Feature | Before | Now |
|---|---|---|
| Medicine database | base44 backend | `src/api/medicineDB.js` (a JS file you edit directly) |
| AI lookups (Scan, Dosage, Interactions, search fallback) | base44 LLM integration | Direct Claude API via `api/llm.js` |
| Image upload for Scan | base44 file storage | Image sent directly to Claude vision API as base64 (no storage needed) |
| Favorites | base44 user accounts | Browser localStorage (no login needed) |
| Push reminders | base44 + VAPID + cloud functions | **Removed** — can be added back later with Supabase if wanted |
| Hosting | base44 | Vercel (free) |
| Auth/login | base44 | **Removed** — anyone can use the app, no signup |

## Estimated costs

| Item | Cost |
|---|---|
| Hosting (Vercel free tier) | $0 |
| Claude API | Free $5 credit at signup. At Haiku 4.5 prices, the included credit covers thousands of AI lookups. After that, pay-as-you-go — pennies per day for normal use. |
| Domain (optional) | ~$12/year |
| **Total to launch** | **$0** |

## If something breaks

1. **Build fails on Vercel** — check the Deployments tab; the error log usually tells you which file is broken.
2. **AI features return "500 Server Error"** — usually means `ANTHROPIC_API_KEY` isn't set in Vercel. Project → Settings → Environment Variables.
3. **Page is blank** — open browser DevTools (F12), check the Console tab for red errors.

## Medical disclaimer

This app provides general information and is not a substitute for professional medical advice. The footer already includes this disclaimer in German and English. If you publish this publicly, you may also want to add a Terms of Service and Privacy Policy page — generators like [TermsFeed](https://termsfeed.com) can create these for free.
