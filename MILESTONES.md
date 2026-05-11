# MediGuide V1 — Build Milestones

Six milestones. Each one is roughly a weekend of focused work. Each ends with something demonstrably better than what came before.

**Pick a milestone, finish it, then move on. Do not skip ahead.** If milestone 3 reveals a problem in milestone 2, fix it before continuing.

After each milestone, the builder should:
1. Commit and push to GitHub
2. Verify it deploys cleanly on Vercel
3. Show her father the working result
4. Take a break before starting the next one

---

## Before any code: legal consult

Before V1 ships to production, have a 30-minute conversation with a Swiss lawyer who knows tech and/or medical-device regulation. Walder Wyss, MLL, and Vischer are reasonable starting points. Cost: roughly CHF 300–500.

The question to put to them: *"We're building a non-commercial educational web app for medication information targeting Swiss parents. What's our liability exposure under PrHG and EU MDR, and what does the disclaimer architecture need to look like?"*

What their answer may change:
- The exact wording in `CONTENT.md` (disclaimers, first-launch modal, Impressum)
- Whether the Impressum lists the daughter, the father, or a different responsible party
- Whether any V1 feature needs to be cut or restructured for safety

**Ideally do this before Milestone 0** so disclaimer copy is right the first time. **At the latest, before Milestone 1** — once Supabase holds real user accounts and family medical data, the regulatory stakes step up materially. Treat this as a precondition for V1, not optional polish.

---

## Milestone 0 — Foundation cleanup (one weekend)

**Why first:** The current rebuild was a port from base44. It works, but a few things need cleanup before serious work starts.

**Tasks:**
1. Verify the existing rebuild builds and deploys cleanly to Vercel
2. Set up the `ANTHROPIC_API_KEY` env var in Vercel
3. Confirm Claude API works end-to-end from the deployed site (test the scan feature)
4. Remove the interaction checker page and route (it's a V1 cut for safety)
5. Remove the dosage calculator's LLM call (we'll rebuild this against curated data in Milestone 4)
6. Add a placeholder dosage calculator that shows "Coming soon — we're rebuilding this with grounded data"
7. Replace the footer disclaimer with a stronger version (template in `CONTENT.md`)
8. Add a first-launch disclaimer modal that requires "I Understand" to dismiss (stored in localStorage)

**Done when:** The deployed app has the safety guardrails in place and no LLM-invented medical content. It will look like a step backwards (fewer features) but be on a solid foundation.

**Commit message:** `milestone 0: foundation cleanup and safety guardrails`

---

## Milestone 1 — Supabase + auth (one weekend)

**Why this next:** Family profiles and dose logging need a real database with real accounts. Setting up Supabase first lets every subsequent milestone build on it.

**Tasks:**
1. Create a Supabase project (free tier)
2. Add `@supabase/supabase-js` to dependencies
3. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local` and Vercel
4. Create `src/api/supabaseClient.js` — a thin wrapper exporting the configured client
5. Implement email-magic-link auth:
   - Sign-in page at `/signin` with email input
   - Magic link redirects to `/auth/callback` which establishes the session
   - Auth state available via `useAuth()` hook in `src/lib/useAuth.js`
6. Protect routes: unauthenticated users get the disclaimer modal + a sign-in prompt; the medication browser and scan features remain available without auth (read-only mode)
7. Authenticated users see their email + a sign-out button in the header
8. Match the design language of the existing app — auth screens should not feel like a different product

**Done when:** A user can sign in with their email, the session persists across reloads, and `useAuth()` returns the current user anywhere in the app.

**Commit message:** `milestone 1: supabase auth with email magic links`

**Watch out for:**
- Magic link callbacks need the redirect URL whitelisted in Supabase
- localhost and the Vercel preview URLs both need to be in the whitelist for dev testing

---

## Milestone 2 — Family profiles (one weekend)

**Why now:** With auth working, family profiles is the smallest end-to-end feature that exercises the whole stack (DB read/write, RLS, auth, UI).

**Tasks:**
1. Apply the `family_members` table from `SCHEMA.md` to Supabase (use the SQL editor)
2. Verify RLS: a user can only see/edit their own family members
3. Build `src/pages/Family.jsx` — list view of family members with add/edit/delete
4. Build `src/components/FamilyMemberForm.jsx` — name, role (self/partner/child), date of birth, weight (kg), allergies (free text for now)
5. Add `/family` to the nav (replace the removed Interactions slot)
6. Use TanStack Query for fetching family members; mutations invalidate the query on success
7. Form validation: name required, DOB required if role is "child", weight optional but numeric
8. Empty state: "Add yourself first, then add the people you care for"

**Done when:** A signed-in user can create a family member, edit them, delete them, and the data persists across sessions. Another user cannot see those family members (verify by signing in with a second account).

**Commit message:** `milestone 2: family profiles with rls`

**Watch out for:**
- Always set `user_id = auth.uid()` on insert. Don't let the client send it.
- DOB is a date, not a datetime. Use date pickers, not datetime pickers.
- Test with a child whose DOB is today (age 0) and a child age 12.

---

## Milestone 3 — Curated medication content (one weekend)

**Why now:** Before we wire up scanning, we need real medication content for the scanner's results to land on. Without this, Milestone 4 has nowhere to send the user.

**Tasks:**
1. Read `MEDICATIONS.md` carefully. It describes the curation framework.
2. Curate the first 10 medications (the daughter does the curation, the father reviews each one before commit). Start with: Paracetamol-Saft, Ibuprofen-Saft, Algifor Junior, Dafalgan, Mefenacid, Triofan-Nasenspray (Kinder), NeoCitran für Kinder, Bepanthen-Salbe, Imodium (note: NOT for under 12), Vitamin D3 Tropfen.
3. Move medication data from `src/api/medicineDB.js` to `src/data/medications.ts` (TypeScript for the strict shape)
4. Add a TypeScript shim to the build so `.ts` files work (Vite handles this; just import the file)
5. Define and export the `Medication` type matching the schema in `MEDICATIONS.md`
6. Update `Home.jsx` and `MedicineDetail.jsx` to read from the new data file
7. Each medication detail page must show: name, what it's for (plain language), how to take it, age-group dosages (only from curated data), warnings, and a "When to call a doctor" callout
8. Add a small "Last reviewed: [date] by [name]" footer to each medication detail page

**Done when:** 10 medications are live, each manually verified against Swiss official sources, each readable and useful for a parent.

**Commit message:** `milestone 3: first 10 curated medications`

**Watch out for:**
- Do NOT copy patient leaflet text verbatim. Rewrite in your own words.
- When in doubt about a dosage, mark the age group as "Consult your pediatrician" rather than guessing.
- Every medication needs both DE and EN content. Don't ship a half-translated entry.

---

## Milestone 4 — Scanner connected to curated data (one weekend)

**Why now:** With content in place, the scanner becomes the killer feature. It needs to identify medications and route to either curated content or a graceful "not in our database" state.

**Tasks:**
1. Update `src/pages/MedicineScan.jsx` to:
   - Take a photo (existing functionality)
   - Send to Claude vision via the existing `/api/llm` endpoint
   - Ask Claude to extract: product name, active ingredient(s), GTIN/EAN if visible, manufacturer
   - DO NOT ask Claude to provide dosage or medical info — only identification
2. After identification, look up the medication in `src/data/medications.ts` by:
   - Exact GTIN match (most reliable, if Claude could read the barcode)
   - Name + active ingredient match (fuzzy, fallback)
3. If found: redirect to `/medicine/:id` with the curated content
4. If not found: show "We identified this as [name] but it's not yet in our database. We're working on adding more medications. Please consult your pharmacist or pediatrician."
5. Add a "Suggest this medication for our database" button on the not-found screen (logs to a `medication_requests` table in Supabase)
6. Improve the camera UX: live preview, capture button, retake option, clear loading state during AI processing
7. Add a manual fallback: "Can't scan? Type the name" — searches the curated DB

**Done when:** A parent can photograph any medication box and either get curated info (for our 10 meds) or a clear, safe message that this one isn't covered yet.

**Commit message:** `milestone 4: scanner connected to curated database`

**Watch out for:**
- Claude vision can hallucinate medication names. The lookup against curated data is the safety net — if there's no match, don't show medical content.
- Image upload size limits: the serverless function has a 4.5MB limit on Vercel free tier. Compress images client-side before sending.

---

## Milestone 5 — Dose logging (one weekend)

**Why this last in V1:** Logging is the retention feature. Builds on auth + family profiles + medications. Closes the V1 loop.

**Tasks:**
1. Apply the `dose_logs` table from `SCHEMA.md` to Supabase
2. On a medication detail page (when authenticated), add a "Log a dose" button
3. Modal flow:
   - Which family member? (select from user's family)
   - Outcome: Given / Skipped / Vomited within 30min / Need refill
   - Time: defaults to now, editable
   - Amount: free text for now (e.g. "5ml", "1 tablet")
   - Notes: optional
4. Save to Supabase with full audit trail (created_at, user_id, family_member_id, medication_id)
5. Build `src/pages/DoseHistory.jsx` showing the user's dose log:
   - Filter by family member
   - Group by day
   - Show: time, medication, family member, outcome, amount
6. Add "Recent doses for [family member]" widget on the family member detail view
7. Edge case: log a dose for a guest (not in family profiles) — allow this with a "Quick log" mode that doesn't require selecting a family member

**Done when:** A parent can log doses, see history, and the data persists. Two parents in the same family cannot yet share — that's V2.

**Commit message:** `milestone 5: dose logging and history`

**Watch out for:**
- Don't compute "too soon for next dose" warnings yet. That's V2 — needs interaction rules we don't have.
- Time zones: store UTC, display in the user's local time. Switzerland is straightforward but be explicit.

---

## After V1: parent testing (do not skip)

Before starting V2, run a structured parent-testing pass. This is the gate, not optional polish.

**Who:** 5–10 parents you know personally. Mix: parents of toddlers, parents of school-age kids, and at least two whose primary language is German.

**The session (per parent, ~15 min):** Hand them V1 on a phone — their phone, not yours. Give three tasks in order, then watch silently:
1. *"Find information about Dafalgan for your child."*
2. *"Pretend you just gave a dose. Log it."*
3. *"Pretend you have a new medicine you don't recognize. Use the app to find out what it is."*

Do not help. Do not narrate. Take notes on hesitations, mis-taps, and anything they say aloud.

**Then ask exactly three questions:**
1. *"What did you think this app was for when you first opened it?"*
2. *"Was there anything that worried you, or that you didn't trust?"*
3. *"If a friend asked what this app does, what would you say?"*

**Reading the results:**
- If 3+ parents stumble on the same task → V1 bug, fix before V2.
- If parents describe the app differently from how you describe it → the copy is wrong.
- If anyone says they wouldn't trust it for their child → ask why. That answer is the single highest-priority V2 input.

**Then decide.** Write down three lists:
1. What to fix in V1 (do this first, before any V2 work).
2. What to build first in V2 — one feature, not three.
3. What to deliberately *not* build. This is the most important list.

The original brief flags "too soon for next dose" alerts as the most likely V2 first feature, because it builds on dose logging and is the brief's named retention hook. Real parents may tell you something else matters more. Believe them.

## A note on pace

Six weekends is the optimistic timeline. Real life will stretch it. That's fine. Don't compress milestones to hit a deadline — the safety guardrails matter more than the schedule.

If a milestone is taking three weekends, that's a signal something is wrong: too much scope creep, hidden complexity, or trying to do it without enough sleep. Stop and reassess with your father (or with me).
