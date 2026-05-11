import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { invokeLLM } from "@/api/aiClient";
import { Calculator, Loader2, Pill, AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const t = {
  de: {
    title: "Dosierungsrechner",
    subtitle: "Gib das Medikament, Alter und Gewicht ein für die genaue Kinderdosis",
    medicine: "Medikament",
    medicinePlaceholder: "z.B. Ibuprofen, Paracetamol...",
    age: "Alter (Jahre)",
    weight: "Gewicht (kg)",
    calculate: "Dosis berechnen",
    loading: "Berechne Dosierung...",
    result: "Empfohlene Dosierung",
    disclaimer: "⚠️ KI-generierte Info – immer Beipackzettel und Arzt konsultieren.",
    again: "Erneut berechnen",
    frequency: "Häufigkeit",
    maxDose: "Maximale Tagesdosis",
    notes: "Hinweise",
    notApplicable: "Nicht geeignet",
  },
  en: {
    title: "Dosage Calculator",
    subtitle: "Enter medicine, age and weight to get the exact child dose",
    medicine: "Medicine",
    medicinePlaceholder: "e.g. Ibuprofen, Paracetamol...",
    age: "Age (years)",
    weight: "Weight (kg)",
    calculate: "Calculate Dose",
    loading: "Calculating dosage...",
    result: "Recommended Dosage",
    disclaimer: "⚠️ AI-generated info – always check the package insert and consult a doctor.",
    again: "Calculate Again",
    frequency: "Frequency",
    maxDose: "Max daily dose",
    notes: "Notes",
    notApplicable: "Not suitable",
  },
};

export default function DosageCalculator() {
  const { lang } = useOutletContext();
  const texts = t[lang];
  const [medicine, setMedicine] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const calculate = async () => {
    if (!medicine.trim() || !age || !weight) return;
    setLoading(true);
    setResult(null);

    const data = await invokeLLM({
      prompt: `You are a pediatric pharmacist. Calculate the appropriate dosage for:
- Medicine: ${medicine}
- Patient age: ${age} years
- Patient weight: ${weight} kg

Respond in ${lang === "de" ? "German" : "English"}.

Return JSON:
{
  "suitable": true/false,
  "single_dose": "dose per administration (e.g. 200mg, 5ml)",
  "frequency": "how often per day (e.g. every 6-8 hours, 3x per day)",
  "max_daily_dose": "maximum daily dose",
  "notes": "any important notes about this dose",
  "warning": "any age/weight specific warnings or null"
}

If the medicine is not suitable for this age/weight, set suitable=false and explain in notes.`,
      response_json_schema: {
        type: "object",
        properties: {
          suitable: { type: "boolean" },
          single_dose: { type: "string" },
          frequency: { type: "string" },
          max_daily_dose: { type: "string" },
          notes: { type: "string" },
          warning: { type: "string" },
        },
      },
    });

    setResult(data);
    setLoading(false);
  };

  return (
    <div className="space-y-5 pb-8">
      <div className="text-center space-y-1 pt-2">
        <div className="bg-[#6184c2] mb-3 rounded-2xl inline-flex items-center justify-center h-14 w-14">
          <Calculator className="h-7 w-7 text-white" />
        </div>
        <h2 className="font-heading font-bold text-2xl text-foreground">{texts.title}</h2>
        <p className="text-muted-foreground font-body text-sm max-w-sm mx-auto">{texts.subtitle}</p>
      </div>

      {!result && (
        <div className="bg-card rounded-2xl border border-border/50 p-5 space-y-4 shadow-sm">
          <div className="space-y-2">
            <Label className="font-body text-sm font-medium">{texts.medicine}</Label>
            <Input
              value={medicine}
              onChange={(e) => setMedicine(e.target.value)}
              placeholder={texts.medicinePlaceholder}
              className="rounded-full font-body"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label className="font-body text-sm font-medium">{texts.age}</Label>
              <Input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="0"
                min="0"
                max="18"
                className="rounded-full font-body"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-body text-sm font-medium">{texts.weight}</Label>
              <Input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="0"
                min="1"
                className="rounded-full font-body"
              />
            </div>
          </div>
          <Button
            onClick={calculate}
            disabled={!medicine.trim() || !age || !weight}
            className="w-full bg-[#6184c2] hover:bg-[#5070b0] active:scale-95 text-white rounded-full h-11 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            {texts.calculate}
          </Button>
        </div>
      )}

      {loading && (
        <div className="bg-card rounded-2xl border border-border/50 p-10 text-center space-y-3">
          <Loader2 className="h-8 w-8 text-[#6184c2] animate-spin mx-auto" />
          <p className="text-muted-foreground font-body text-sm">{texts.loading}</p>
        </div>
      )}

      {result && !loading && (
        <div className="space-y-4">
          {/* Header */}
          <div className="bg-card rounded-2xl border border-border/50 p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-xl bg-[#6184c2]/10 flex items-center justify-center">
                <Pill className="h-5 w-5 text-[#6184c2]" />
              </div>
              <div>
                <p className="font-heading font-bold text-base text-foreground">{medicine}</p>
                <p className="text-xs text-muted-foreground font-body">{age} {lang === "de" ? "Jahre" : "years"} · {weight} kg</p>
              </div>
            </div>

            {!result.suitable ? (
              <div className="bg-red-50 rounded-xl border border-red-200 p-4">
                <p className="font-heading font-semibold text-red-700 text-sm">{texts.notApplicable}</p>
                <p className="text-sm text-red-600 font-body mt-1">{result.notes}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Single dose */}
                <div className="bg-green-50 rounded-xl border border-green-200 p-4">
                  <p className="text-xs text-green-700 font-body uppercase tracking-wide mb-1">{lang === "de" ? "Einzeldosis" : "Single dose"}</p>
                  <p className="font-heading font-bold text-2xl text-green-800">{result.single_dose}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {result.frequency && (
                    <div className="bg-blue-50 rounded-xl border border-blue-100 p-3">
                      <p className="text-xs text-blue-600 font-body mb-1">{texts.frequency}</p>
                      <p className="font-heading font-semibold text-sm text-foreground">{result.frequency}</p>
                    </div>
                  )}
                  {result.max_daily_dose && (
                    <div className="bg-purple-50 rounded-xl border border-purple-100 p-3">
                      <p className="text-xs text-purple-600 font-body mb-1">{texts.maxDose}</p>
                      <p className="font-heading font-semibold text-sm text-foreground">{result.max_daily_dose}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Notes */}
          {result.notes && result.suitable && (
            <div className="bg-card rounded-2xl border border-border/50 p-4 shadow-sm">
              <p className="text-xs text-muted-foreground font-body uppercase tracking-wide mb-2">{texts.notes}</p>
              <p className="text-sm font-body text-foreground/80 leading-relaxed">{result.notes}</p>
            </div>
          )}

          {/* Warning */}
          {result.warning && (
            <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                <span className="font-heading font-semibold text-sm text-foreground">{lang === "de" ? "Hinweis" : "Warning"}</span>
              </div>
              <p className="text-sm font-body text-foreground/80">{result.warning}</p>
            </div>
          )}

          <p className="text-xs text-muted-foreground font-body text-center">{texts.disclaimer}</p>

          <Button onClick={() => setResult(null)} variant="outline" className="w-full gap-2 rounded-full border-[#6184c2] text-[#6184c2]">
            <RefreshCw className="h-4 w-4" />
            {texts.again}
          </Button>
        </div>
      )}
    </div>
  );
}