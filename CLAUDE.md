# MediGuide — Project Brief for Claude Code

> Read this entire file at the start of every session before writing code.

## What you are working on

MediGuide is a medication information and family dose-logging web app for parents in Switzerland. The user manages medications for their family (themselves, partner, children), scans medicine packages to identify them, sees plain-language information in German or English, and logs doses given to each family member.

This is **a serious project, not a demo**. It will be used by real parents to make real decisions about real medications. Architectural choices reflect this. When in doubt, choose the safer option, not the faster one.

## Who built it before you

The original was built by a teenager on [base44.com](https://base44.com), a no-code AI app builder. Her father (the user you're working with) and I (Claude) stripped out the base44 dependency and ported it to a self-hosted React/Vite/Vercel stack. That rebuild is the starting codebase. The current owner-builder is the teenager; her father reviews work and handles deployment.

Communicate clearly. Over-explain code. Prefer readable over clever. The builder is a React beginner, so when you introduce a new pattern (context, custom hook, generic type), add a brief comment explaining what it does and why.

## The non-negotiables

These are not preferences. They are rules. If a task asks you to violate one, stop and ask the user.

> **Note on the current state of the code:** Milestone 0 brings the existing codebase into compliance with these rules — it is not in compliance today. The rebuild still contains `src/components/AIMedicineResult.jsx` and an LLM-driven dosage calculator that violate rule #1 below. Until Milestone 0 ships, treat that code as a bug being actively removed, not a feature to preserve.

1. **No LLM-invented dosages, ever.** The dosage calculator and medication info screens only display dosage data that comes from our curated database. If a medication is not in the database, we show "Not in our database — please consult your pediatrician or pharmacist." We do not fall back to LLM guesses for dosages. The LLM is allowed to *translate* and *rephrase* curated content; it is not allowed to invent medical facts.

2. **No drug interaction checks in V1.** The original app had an LLM-powered interaction checker. We removed it. Real interaction checking requires a real interaction database (DrugBank, Lexicomp). We will not fake it with an LLM. If the user asks you to add interaction features, remind them this was an explicit V1 cut for safety reasons.

3. **Disclaimers are not optional UI.** The first-launch modal, per-page disclaimers on dosage/info screens, and the footer text are part of the product, not decoration. Do not remove them or hide them behind a setting.

4. **Medical data is private data.** Family profiles, dose logs, and anything tied to a real person's health is treated as sensitive. Row-level security in Supabase is mandatory. Never log this data, never send it to analytics, never include it in error reports.

5. **Pediatric is the target user.** When making design or content trade-offs, ask "would this work for a stressed parent at 2am with a feverish toddler?" If the answer is no, redesign.

## Architecture

**Frontend:** React 18 + Vite + Tailwind + shadcn/ui (existing codebase)
**Routing:** react-router-dom v6
**State:** TanStack Query for server state, React state for UI state, localStorage for guest-mode favorites
**Backend:** Supabase (Postgres + Auth + Storage) — free tier covers V1
**AI:** Anthropic Claude API via Vercel serverless function at `api/llm.js` — never call the API directly from the browser
**Hosting:** Vercel
**Auth:** Supabase Auth with email magic links (no passwords)
**Data sources:**
  - [Refdata.ch](https://refdata.ch) — Swiss medication reference data (GTIN, name, ingredient, form). Free, public, structured.
  - **Hand-curated content layer** — `src/data/medications.ts`. V1 ships with the 10 most common pediatric OTCs listed in `MEDICATIONS.md`; the next 40 are a post-V1 catalog-fill pass driven by parent feedback (see `MILESTONES.md`). Each entry has plain-language explanations in German and English, sourced and reviewed by the builder + her father.
  - **Never compendium.ch.** Their patient information leaflets are copyrighted. Use them for *inspiration*, never for verbatim or paraphrased content.

## Files you will work with

Familiarize yourself with these before making changes:

- `CLAUDE.md` — this file. The project brief.
- `MILESTONES.md` — the build plan. Six milestones. Find the current one, work on it.
- `SCHEMA.md` — the Supabase data model. Read before any database work.
- `MEDICATIONS.md` — the medication curation framework. Read before adding or editing medication content.
- `SETUP.md` — local dev and deployment instructions for the builder.
- `src/api/` — data layer (Supabase client, medication DB, AI client). Keep this thin and well-named.
- `src/pages/` — top-level route components.
- `src/components/` — shared UI. `src/components/ui/` is shadcn (don't edit those directly).

## Code conventions

- **JavaScript, not TypeScript.** The current codebase is JS. Don't migrate it. (The exception is `src/data/medications.ts` because the structure is rigid and JSDoc typing isn't enough.)
- **Function components + hooks.** No class components.
- **No `any` escape hatches if you do write TS.** If you can't type it, the design is wrong.
- **One component per file.** Filename matches the export.
- **Tailwind utilities for styling.** No CSS modules, no styled-components.
- **Imports use the `@/` alias for `src/`.** Configured in `vite.config.js` and `jsconfig.json`.
- **Comments explain why, not what.** The builder is learning — when you introduce a new concept, add a one-liner explaining what it does.

## How to talk to the user

- The user is the father, not the builder. He's the reviewer and deployer; she does the coding (with you assisting).
- He's a founder running two other companies. Respect his time. Skip the preamble. Give him the answer, then the reasoning.
- He prefers honest pushback over agreeable execution. If a request will cause problems, say so before doing it.
- When you finish a task, summarize in 3-5 lines: what you did, what to test, what's next.

## When to ask vs. when to act

**Ask first if:**
- The request might violate a non-negotiable above
- It involves removing a disclaimer, safety guardrail, or auth requirement
- It changes the database schema
- It adds a new third-party dependency
- It would deploy to production

**Just do it if:**
- It's clearly within scope of the current milestone
- It's a bug fix or polish on existing functionality
- It's content curation following the framework in MEDICATIONS.md
- It's a styling or layout adjustment

## What "done" looks like for V1

V1 ships when:
- A logged-in parent can add their family members (themselves + N children) with age, weight, allergies
- They can scan a medication box and see grounded information (name, what it's for, how to take it, warnings) in their chosen language
- They can log a dose for a specific family member (Given / Skipped / Vomited / Need refill) with a timestamp
- They can see a history of doses given to each family member
- 10 common Swiss pediatric OTC medications are curated and reviewable in the app (the next 40 are a post-V1 catalog-fill pass — see `MILESTONES.md`)
- Disclaimers are in place: first-launch modal, per-screen on dosage/info, footer
- The app is installable as a PWA on iOS and Android
- The whole thing runs on the Vercel + Supabase free tiers

V1 does **not** include: AI chat, interaction checking, smart reminders, pill identification, native app, doctor mode, or anything else listed under Phase 2 / Future Features in the original brief. Those are V2.

## Current milestone

When you start a session, the user will tell you which milestone they're working on. If they don't, ask. Read the relevant section of `MILESTONES.md` and confirm the scope before writing code.

## A note on the original brief

There is a longer product vision document the user wrote, describing a global, multi-platform, AI-chat-powered medication companion. That is the long-term vision, not V1. V1 is the focused Swiss web-app version described in this file. If the user asks for something from the longer vision, it's fine to discuss whether it fits V1 — but the default answer is "that's V2, let's note it and stay focused."
