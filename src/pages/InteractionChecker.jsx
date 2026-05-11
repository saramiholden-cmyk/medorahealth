import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { invokeLLM } from "@/api/aiClient";
import { Plus, X, Loader2, AlertTriangle, CheckCircle2, ShieldAlert, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const t = {
  de: {
    title: "Wechselwirkungen prüfen",
    subtitle: "Gib 2 oder mehr Medikamente ein und prüfe ob sie sicher kombiniert werden können",
    add: "Medikament hinzufügen",
    placeholder: "Medikament eingeben...",
    check: "Jetzt prüfen",
    safe: "Sicher zu kombinieren",
    warning: "Vorsicht empfohlen",
    danger: "Gefährliche Kombination",
    summary: "Zusammenfassung",
    details: "Details",
    needTwo: "Bitte mindestens 2 Medikamente eingeben",
    loading: "Prüfe Wechselwirkungen...",
    disclaimer: "⚠️ KI-generierte Info – kein Ersatz für ärztlichen Rat.",
    checkAgain: "Erneut prüfen",
  },
  en: {
    title: "Interaction Checker",
    subtitle: "Enter 2 or more medicines to check if they are safe to take together",
    add: "Add medicine",
    placeholder: "Enter medicine name...",
    check: "Check Now",
    safe: "Safe to combine",
    warning: "Caution advised",
    danger: "Dangerous combination",
    summary: "Summary",
    details: "Details",
    needTwo: "Please enter at least 2 medicines",
    loading: "Checking interactions...",
    disclaimer: "⚠️ AI-generated info – not a substitute for medical advice.",
    checkAgain: "Check Again",
  },
};

export default function InteractionChecker() {
  const { lang } = useOutletContext();
  const texts = t[lang];
  const [medicines, setMedicines] = useState(["", ""]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const updateMed = (i, val) => {
    const updated = [...medicines];
    updated[i] = val;
    setMedicines(updated);
  };

  const addMed = () => setMedicines([...medicines, ""]);
  const removeMed = (i) => setMedicines(medicines.filter((_, idx) => idx !== i));

  const checkInteractions = async () => {
    const meds = medicines.filter(m => m.trim());
    if (meds.length < 2) return;
    setLoading(true);
    setResult(null);

    const data = await invokeLLM({
      prompt: `You are a clinical pharmacist. Check drug interactions between these medicines: ${meds.join(", ")}.
      
Respond in ${lang === "de" ? "German" : "English"}.

Return JSON:
{
  "risk_level": "safe" | "warning" | "danger",
  "summary": "1-2 sentence overall summary",
  "interactions": [
    {
      "medicine_a": "name",
      "medicine_b": "name",
      "severity": "safe" | "warning" | "danger",
      "description": "what happens when combined"
    }
  ],
  "recommendation": "what the user should do"
}`,
      response_json_schema: {
        type: "object",
        properties: {
          risk_level: { type: "string" },
          summary: { type: "string" },
          interactions: {
            type: "array",
            items: {
              type: "object",
              properties: {
                medicine_a: { type: "string" },
                medicine_b: { type: "string" },
                severity: { type: "string" },
                description: { type: "string" },
              },
            },
          },
          recommendation: { type: "string" },
        },
      },
    });

    setResult(data);
    setLoading(false);
  };

  const riskConfig = {
    safe: { color: "bg-green-50 border-green-200 text-green-700", icon: CheckCircle2, iconColor: "text-green-600", label: texts.safe },
    warning: { color: "bg-amber-50 border-amber-200 text-amber-700", icon: ShieldAlert, iconColor: "text-amber-600", label: texts.warning },
    danger: { color: "bg-red-50 border-red-200 text-red-700", icon: AlertTriangle, iconColor: "text-red-600", label: texts.danger },
  };

  return (
    <div className="space-y-5 pb-8">
      <div className="text-center space-y-1 pt-2">
        <div className="bg-[#6184c2] mb-3 rounded-2xl inline-flex items-center justify-center h-14 w-14">
          <Zap className="h-7 w-7 text-white" />
        </div>
        <h2 className="font-heading font-bold text-2xl text-foreground">{texts.title}</h2>
        <p className="text-muted-foreground font-body text-sm max-w-sm mx-auto">{texts.subtitle}</p>
      </div>

      {!result && (
        <div className="bg-card rounded-2xl border border-border/50 p-5 space-y-3 shadow-sm">
          {medicines.map((med, i) => (
            <div key={i} className="flex gap-2">
              <Input
                value={med}
                onChange={(e) => updateMed(i, e.target.value)}
                placeholder={`${texts.placeholder} ${i + 1}`}
                className="rounded-full font-body"
              />
              {medicines.length > 2 && (
                <Button variant="ghost" size="icon" onClick={() => removeMed(i)} className="flex-shrink-0 rounded-full text-muted-foreground">
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          <Button variant="outline" size="sm" onClick={addMed} className="gap-2 rounded-full text-[#6184c2] border-[#6184c2] w-full">
            <Plus className="h-4 w-4" />
            {texts.add}
          </Button>
          <Button
            onClick={checkInteractions}
            disabled={medicines.filter(m => m.trim()).length < 2}
            className="w-full bg-[#6184c2] hover:bg-[#5070b0] active:scale-95 text-white rounded-full h-11 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            {texts.check}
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
          {/* Risk level banner */}
          {(() => {
            const cfg = riskConfig[result.risk_level] || riskConfig.warning;
            const Icon = cfg.icon;
            return (
              <div className={`rounded-2xl border-2 p-5 ${cfg.color}`}>
                <div className="flex items-center gap-3 mb-2">
                  <Icon className={`h-6 w-6 ${cfg.iconColor}`} />
                  <span className="font-heading font-bold text-lg">{cfg.label}</span>
                </div>
                <p className="font-body text-sm leading-relaxed">{result.summary}</p>
              </div>
            );
          })()}

          {/* Interactions */}
          {result.interactions?.length > 0 && (
            <div className="bg-card rounded-2xl border border-border/50 p-5 shadow-sm space-y-3">
              <h3 className="font-heading font-bold text-base text-foreground">{texts.details}</h3>
              {result.interactions.map((inter, i) => {
                const cfg = riskConfig[inter.severity] || riskConfig.warning;
                const Icon = cfg.icon;
                return (
                  <div key={i} className={`rounded-xl border p-4 ${cfg.color}`}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <Icon className={`h-4 w-4 ${cfg.iconColor}`} />
                      <span className="font-heading font-semibold text-sm">{inter.medicine_a} + {inter.medicine_b}</span>
                    </div>
                    <p className="text-sm font-body leading-relaxed">{inter.description}</p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Recommendation */}
          {result.recommendation && (
            <div className="bg-card rounded-2xl border border-border/50 p-5 shadow-sm">
              <p className="text-sm font-body text-foreground/80 leading-relaxed">{result.recommendation}</p>
            </div>
          )}

          <p className="text-xs text-muted-foreground font-body text-center">{texts.disclaimer}</p>

          <Button onClick={() => setResult(null)} variant="outline" className="w-full gap-2 rounded-full border-[#6184c2] text-[#6184c2]">
            {texts.checkAgain}
          </Button>
        </div>
      )}
    </div>
  );
}