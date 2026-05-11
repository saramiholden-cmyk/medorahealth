# MediGuide — Medication Curation Framework

> The hardest part of this project is not the code. It is making sure the medical content is right.

This document defines how medications are curated, what fields they have, and how to source the information legally and safely.

## Who curates

The daughter (builder) does the initial curation. Her father reviews every entry before it ships to production. Every medication file has a "Last reviewed by [name] on [date]" line at the bottom that gets updated on each review.

If neither of them feels confident on a medication (unusual dosing, contraindications they don't fully understand), they skip it and pick a different one. **Do not curate medications you don't understand.**

## What we curate vs. what we don't

**In scope for V1:** The 10 most common over-the-counter (OTC) pediatric medications in Switzerland (listed below). Pain/fever, cold, vitamins, basic skin care.

**Post-V1 catalog fill:** The next 40 medications — more cold/cough, allergies, digestion, more skin — are curated after the parent-testing pass in `MILESTONES.md`. Real parent feedback determines which 40 to prioritize. Do not curate them in V1; ship the 10 first, then let user feedback drive the order.

**Out of scope for V1:**
- Any prescription-only medication (Rx) — these need pharmacist/doctor involvement and we don't replace that
- Anything for serious conditions (heart, neurological, psychiatric, oncology)
- Anything where the dosing is complex (weight-based + age-based + condition-based)
- Anything where the user manual specifically says "consult a doctor before using" as the primary instruction

Pick boring, common medications. Paracetamol-Saft is more useful to curate than some obscure herbal remedy, even if the herbal one feels more interesting.

## The data shape

The full TypeScript type lives in `src/data/medications.ts`. Conceptually, each medication has:

**Identity**
- `id` — unique string, kebab-case (e.g. `paracetamol-saft-200mg-5ml`)
- `name` — primary display name (e.g. "Paracetamol-Saft")
- `name_alternatives` — array of alternative names users might search for
- `active_ingredient` — generic name (e.g. "Paracetamol", "Ibuprofen")
- `gtins` — array of GTIN/EAN barcodes for known package variants (sourced from Refdata.ch)
- `dosage_form` — "Sirup", "Tablette", "Zäpfchen", "Tropfen", "Salbe", "Nasenspray", etc.
- `strength` — e.g. "200 mg / 5 ml" or "400 mg"

**Plain-language content (DE and EN)**
- `what_for_de` / `what_for_en` — 1-2 sentences: what is this for, in plain language
- `how_to_take_de` / `how_to_take_en` — 2-3 sentences: how to take it
- `warnings_de` / `warnings_en` — bullet-style list of key warnings (not all warnings — the most important ones for a parent)
- `when_to_call_doctor_de` / `when_to_call_doctor_en` — short list: when does this become a doctor situation

**Age-group dosing**
- `age_groups` — array of `{ age_range, dosage, max_daily, allowed }`
- For age groups where the medication is not recommended, set `allowed: false` and put "Nicht geeignet — Arzt fragen" in the dosage field
- For age groups with complex dosing, set `allowed: true` but put "Mit Arzt/Apotheker absprechen" in dosage and leave max_daily empty

**Metadata**
- `category` — one of: Schmerzmittel, Erkältung, Magen-Darm, Allergie, Fieber, Vitamine, Haut, Sonstiges
- `last_reviewed_at` — ISO date
- `last_reviewed_by` — name
- `sources` — array of URLs/citations used during curation

## Sourcing rules

These are not suggestions. Follow them.

### What you may use as sources

1. **Refdata.ch** — for product identification only (name, GTIN, form, ingredient). This is the canonical Swiss reference. Free to use, public, structured. Cite it.

2. **Swissmedic** ([swissmedic.ch](https://www.swissmedic.ch)) — the Swiss regulator. Use for authorization status and official warnings. Public domain factual information.

3. **Public-domain medical references**:
   - WHO Essential Medicines documentation
   - Cochrane reviews (peer-reviewed, public)
   - EMA (European Medicines Agency) public assessment reports

4. **Your own clinical knowledge** — if either curator has medical training or has been a parent of children given this medication and knows it well from experience.

### What you may NOT use as sources

1. **compendium.ch patient leaflets** — copyrighted. Do not copy, paraphrase, or "rewrite" their text. You may read them for personal understanding but the content you write must be independently sourced and worded.

2. **Other medication apps** (MyTherapy, Medisafe, etc.) — assume their content is copyrighted. Don't copy their phrasing.

3. **LLMs as a source** — Claude, ChatGPT, Gemini are not sources. You *may* use them to translate already-curated content between German and English (either direction), and a human must review the translation before commit. You *may not* ask them "what's the pediatric dose of X" and use that answer.

4. **Random websites** — pharma blogs, parenting sites, Wikipedia (yes, even Wikipedia). They may be right; they may not. Either way they're not defensible if something goes wrong.

### How to write the plain-language content

Three rules:

1. **Write for a stressed parent at 2am.** Not for a doctor. Not for yourself proving you understand medicine. Short sentences. Common words.

2. **Be specific about what you don't know.** "Always consult your pediatrician for children under 2" is better than guessing a dose for a 1-year-old.

3. **Never reassure unjustifiably.** "This is generally safe" is dangerous phrasing. "When taken at the recommended dose, side effects are usually mild" is honest.

Examples — *good* vs *not good*:

❌ "May cause gastrointestinal irritation"
✅ "Can upset your stomach. Take with food if this happens."

❌ "Contraindicated in patients with hepatic insufficiency"
✅ "Do not use if your child has liver problems. Ask your doctor."

❌ "Hepatotoxic at high doses"
✅ "Taking more than the maximum daily dose can cause serious liver damage, even hours or days later. Never exceed the limit on the package, and do not combine with other paracetamol-containing medicines."

❌ "Generally well tolerated in pediatric populations"
✅ "Most children tolerate this medicine well. Watch for rash, breathing problems, or unusual sleepiness — call your doctor or 144 if these happen."

## The first 10 medications

Start here. These are the most common Swiss pediatric OTCs. Curate in this order so that if you get tired and stop, you've covered the most-used ones.

1. **Paracetamol-Saft** (Dafalgan, Panadol, Tylenol — same active ingredient)
2. **Ibuprofen-Saft** (Algifor Junior, Algifor Dolo)
3. **Algifor Dolo Kapseln** (Ibuprofen, older children)
4. **Dafalgan Tabletten** (Paracetamol, older children and adults)
5. **Mefenacid** (Mefenaminsäure — common in CH for pain/fever, distinct from ibu)
6. **Triofan-Nasenspray Kinder** (Xylometazolin 0.05%)
7. **NeoCitran Kinder** (combination, contains paracetamol — important interactions!)
8. **Bepanthen Wund- und Heilsalbe** (Dexpanthenol)
9. **Vitamin D3 Tropfen** (Vi-De 3, ViDe 3)
10. **Imodium** (Loperamid — **explicitly NOT for under 12** — curate it specifically to communicate this)

After these, the next 40 should cover: more cold/cough (Triomer, Vibrocil, Husten-Sirupe), allergies (Cetirizine, Loratadin), more pain (Mefenamic, Aspirin — note: not for kids), digestion (Smecta, Imodium, Bioflorin), skin (Bepanthen variants, Anti-Brumm, sun creams).

## QA checklist for each medication

Before marking a medication as reviewed:

- [ ] All required fields filled (no `TODO` strings)
- [ ] Both German and English content present
- [ ] Sources cited (at least Refdata.ch + one regulatory source)
- [ ] Age groups cover at least: 0-1y, 1-6y, 6-12y, adult — with appropriate allowed/not-allowed
- [ ] Max daily dose stated for every "allowed" age group
- [ ] At least one warning about overdose / combining with other medicines
- [ ] "When to call a doctor" is specific, not generic
- [ ] Read it aloud — does it sound like a human wrote it? Does it sound clear at 2am?
- [ ] Father has reviewed and signed off

## When you're not sure

If you reach a point in curation where you're not sure if something is right:

1. **Stop.** Don't ship that medication.
2. Add a comment in the file noting what you're unsure about.
3. Ask a pharmacist (Swiss pharmacies are good for this — they're trained and often happy to help). Apotheke counter, after the queue dies down, with a specific question.
4. If that's not available, skip the medication for now and move on.

The list of 50 is not sacred. 35 medications curated well is better than 50 curated sloppily.

## A note on liability

This framework exists because the consequences of getting this wrong are real. A parent doses their feverish 8-month-old based on what they see in this app. If the dose is wrong, the harm is immediate and the harm is to a baby.

There is no version of this product where "we used AI to generate the content" is an acceptable answer to that scenario. Curated, sourced, reviewed content is the product. The app is the wrapper.
