# MediGuide

A medication information and family dose-logging web app for parents in Switzerland.

Built with React + Vite + Tailwind + Supabase + Claude API. Deploys free on Vercel.

**👉 [CLAUDE.md](./CLAUDE.md)** — the project brief Claude Code reads at session start.
**👉 [MILESTONES.md](./MILESTONES.md)** — the V1 build plan, six milestones.
**👉 [SETUP.md](./SETUP.md)** — local dev and deployment instructions.
**👉 [DAUGHTERS_GUIDE.md](./DAUGHTERS_GUIDE.md)** — orientation for the builder.

## V1 features

- 🔍 Search a hand-curated medication database (German + English)
- 📸 Scan a medication box — Claude identifies it, the app routes to curated content
- 👪 Family profiles with row-level-secured Supabase auth
- 📝 Log doses given to each family member, with history
- 📱 Mobile-first, installable as a PWA

## Deliberately not in V1

- **Drug interaction checking.** Needs a real interaction database (DrugBank, Lexicomp), not LLM guesses.
- **LLM-generated dosages.** All dosage data is from the curated content layer only — see the non-negotiables in `CLAUDE.md`.
- **AI chat about medicines.** V2 candidate.

The reasoning is in `CLAUDE.md`.

## Disclaimer

This app provides information only. It is not a substitute for medical advice. Always consult a doctor or pharmacist for medical decisions. For emergencies in Switzerland: 144.
