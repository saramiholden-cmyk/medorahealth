# MediGuide — Disclaimer & Safety Copy

Reusable, reviewed text for the guardrails. Don't write your own version mid-build; use these.

---

## First-launch modal

Shown once per user (stored in localStorage). Cannot be dismissed except by pressing "Ich verstehe" / "I understand". No "X", no escape key, no click-outside-to-close.

### German

**Title:** Willkommen bei MediGuide

**Body:**
MediGuide hilft dir, Medikamente zu verstehen und Dosen für deine Familie zu erfassen.

**Wichtig:**
- Diese App ist eine Informationshilfe — kein Ersatz für ärztlichen Rat.
- Bei jeder Unsicherheit: Apotheke oder Arzt fragen.
- In Notfällen: Tel. 144 (Schweiz)
- Verwende diese App nicht zur Diagnose oder Behandlung.

Wenn du fortfährst, bestätigst du, dass du diese Hinweise verstanden hast.

**Button:** Ich verstehe

### English

**Title:** Welcome to MediGuide

**Body:**
MediGuide helps you understand medications and track doses for your family.

**Important:**
- This app provides information only — it is not a substitute for medical advice.
- When in doubt: ask a pharmacist or doctor.
- In emergencies: call 144 (Switzerland)
- Do not use this app for diagnosis or treatment.

By continuing, you confirm that you understand these notices.

**Button:** I understand

---

## Footer disclaimer (every page)

### German
⚠️ MediGuide ist eine Informationshilfe und ersetzt keinen ärztlichen Rat. Bei Beschwerden, Unsicherheiten oder Notfällen: Apotheke, Arzt oder Tel. 144 kontaktieren.

### English
⚠️ MediGuide provides information only and does not replace medical advice. For symptoms, questions, or emergencies: contact your pharmacist, doctor, or call 144.

---

## Medication detail page header banner

Small banner at the top of every medication detail page, not dismissable.

### German
Diese Informationen sind sorgfältig recherchiert, aber kein Ersatz für die Beratung durch Apotheker oder Arzt. Bei jeder Frage zur Anwendung bei deinem Kind: nachfragen.

### English
This information is carefully researched but does not replace advice from your pharmacist or doctor. For any question about using this with your child: ask.

---

## "Not in our database" message (after scan)

### German
Wir haben dieses Medikament als **[name]** erkannt, aber es ist noch nicht in unserer Datenbank.

Bitte sprich mit deinem Apotheker oder Kinderarzt, bevor du es deinem Kind gibst. Du kannst uns auch helfen, indem du dieses Medikament für unsere Datenbank vorschlägst.

**[Button: Medikament vorschlagen]**

### English
We identified this medication as **[name]**, but it isn't in our database yet.

Please talk to your pharmacist or pediatrician before giving it to your child. You can also help us by suggesting this medication for our database.

**[Button: Suggest medication]**

---

## Dosage page caveat (above every dosage table)

### German
Die folgenden Dosierungen sind die in der Schweiz üblichen Standarddosen für gesunde Kinder. Sie ersetzen nicht die individuelle Beratung. Wende dich an Apotheker oder Arzt, wenn:
- dein Kind chronisch krank ist
- dein Kind andere Medikamente nimmt
- du unsicher bist beim Gewicht oder Alter
- die Dosis nicht zu deinem Kind zu passen scheint

### English
The dosages below are standard doses commonly used in Switzerland for healthy children. They do not replace individual advice. Consult your pharmacist or doctor if:
- your child has a chronic condition
- your child is taking other medications
- you're unsure about the weight or age
- the dose doesn't seem right for your child

---

## "When to call a doctor" callout (varies per medication, but use this structure)

### German format
**Wann zum Arzt:**
- [specific symptom or sign]
- [specific symptom or sign]
- [specific symptom or sign]

Im Notfall: 144

### English format
**When to call a doctor:**
- [specific symptom or sign]
- [specific symptom or sign]
- [specific symptom or sign]

In emergencies: 144

---

## Imprint / Impressum page

Required by Swiss law for any publicly accessible website with commercial intent (and a good idea regardless).

### Template

**Impressum**

MediGuide

[Address — daughter's school project initially, do not list your home address. Use a registered business address or omit if it stays non-commercial.]

E-Mail: [contact@mediguide.example]

**Verantwortlich für den Inhalt:**
[Name of the person responsible — discuss with father whether this is the daughter (with parental consent line) or the father]

**Haftungsausschluss:**
Die Inhalte dieser Webseite werden mit grösstmöglicher Sorgfalt erstellt. Der Betreiber übernimmt jedoch keine Gewähr für die Richtigkeit, Vollständigkeit und Aktualität der bereitgestellten Inhalte. Die Informationen auf dieser Webseite ersetzen keine medizinische Beratung. Bei gesundheitlichen Problemen oder Fragen wenden Sie sich an Ihren Arzt oder Apotheker.

---

## Style notes

- Always pair the warning with the action. Not "this can be dangerous" but "this can be dangerous — call 144 if [symptom]".
- Use 144 (Swiss emergency number) by name. Don't just say "emergency services."
- "Apotheker" appears before "Arzt" in most messages — pharmacists are the front line for OTC questions and we want to direct routine queries to them.
- Never use "wir empfehlen" (we recommend) for medical decisions. We don't recommend. We inform.
