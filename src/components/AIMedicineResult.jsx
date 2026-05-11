import { useState, useEffect } from "react";
import { invokeLLM } from "@/api/aiClient";
import { Loader2, Info, Clock, Users, AlertTriangle, Sparkles, CheckCircle2, XCircle } from "lucide-react";

const t = {
  de: {
    aiResult: "KI-Ergebnis",
    aiSub: "Nicht in der Datenbank – KI-generierte Information",
    whatFor: "Wofür ist es?",
    howToTake: "So einnehmen",
    whoCanTake: "Wer kann es nehmen & wie viel?",
    warnings: "Warnhinweise",
    allowed: "✓ Geeignet",
    notAllowed: "✗ Nicht geeignet",
    dosage: "Dosierung",
    notFound: "Kein Medikament gefunden",
    notFoundSub: "Bitte überprüfe den Namen und versuche es erneut.",
    loading: "KI sucht nach Informationen...",
    disclaimer: "⚠️ KI-generierte Information – kein Ersatz für ärztlichen Rat.",
  },
  en: {
    aiResult: "AI Result",
    aiSub: "Not in database – AI-generated information",
    whatFor: "What is it for?",
    howToTake: "How to take it",
    whoCanTake: "Who can take it & how much?",
    warnings: "Warnings",
    allowed: "✓ Suitable",
    notAllowed: "✗ Not suitable",
    dosage: "Dosage",
    notFound: "Medicine not found",
    notFoundSub: "Please check the name and try again.",
    loading: "AI is looking up information...",
    disclaimer: "⚠️ AI-generated information – not a substitute for medical advice.",
  },
};

export default function AIMedicineResult({ query, lang }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [lastQuery, setLastQuery] = useState("");
  const texts = t[lang];

  useEffect(() => {
    if (!query || query.length < 3) {
      setResult(null);
      return;
    }
    const timer = setTimeout(() => {
      if (query !== lastQuery) {
        fetchAIResult(query);
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [query]);

  const fetchAIResult = async (q) => {
    setLoading(true);
    setLastQuery(q);
    const data = await invokeLLM({
      prompt: `You are a medical information expert. The user is searching for a medicine called "${q}".
      
Provide accurate medical information about this medicine. Respond in ${lang === "de" ? "German" : "English"}.

If this is a real medicine/drug, return found=true with all details.
If this is not a recognizable medicine, return found=false.

Return JSON:
{
  "found": true/false,
  "name": "official medicine name",
  "category": "category in ${lang === "de" ? "German" : "English"}",
  "description": "what it is used for, 2-3 sentences",
  "usage": "how and when to take it, 2-3 sentences",
  "warnings": "key warnings and contraindications, 2-3 sentences",
  "age_groups": [
    { "age_range": "age group", "dosage": "dose", "allowed": true/false }
  ]
}`,
      response_json_schema: {
        type: "object",
        properties: {
          found: { type: "boolean" },
          name: { type: "string" },
          category: { type: "string" },
          description: { type: "string" },
          usage: { type: "string" },
          warnings: { type: "string" },
          age_groups: {
            type: "array",
            items: {
              type: "object",
              properties: {
                age_range: { type: "string" },
                dosage: { type: "string" },
                allowed: { type: "boolean" },
              },
            },
          },
        },
      },
    });
    setResult(data);
    setLoading(false);
  };

  if (!query || query.length < 3) return null;

  return (
    <div className="space-y-3">
      {/* AI badge header */}
      <div className="flex items-center gap-2">
        <div className="h-px flex-1 bg-border/50" />
        <div className="flex items-center gap-1.5 bg-violet-50 border border-violet-200 rounded-full px-3 py-1">
          <Sparkles className="h-3.5 w-3.5 text-violet-500" />
          <span className="text-xs font-medium text-violet-700 font-body">{texts.aiResult}</span>
        </div>
        <div className="h-px flex-1 bg-border/50" />
      </div>

      {loading && (
        <div className="bg-card rounded-2xl border border-border/50 p-8 text-center space-y-3">
          <Loader2 className="h-7 w-7 text-violet-500 animate-spin mx-auto" />
          <p className="text-muted-foreground font-body text-sm">{texts.loading}</p>
        </div>
      )}

      {result && !loading && (
        <>
          {!result.found ? (
            <div className="bg-card rounded-2xl border border-border/50 p-8 text-center space-y-2">
              <p className="font-heading font-semibold text-foreground">{texts.notFound}</p>
              <p className="text-muted-foreground font-body text-sm">{texts.notFoundSub}</p>
            </div>
          ) : (
            <div className="bg-card rounded-2xl border border-violet-200 shadow-sm overflow-hidden">
              {/* Header */}
              <div className="bg-violet-50 px-5 py-4 border-b border-violet-100">
                <div className="flex items-center gap-2 mb-0.5">
                  <Sparkles className="h-4 w-4 text-violet-500" />
                  <span className="text-xs text-violet-600 font-body">{texts.aiSub}</span>
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground">{result.name}</h3>
                {result.category && (
                  <span className="inline-block mt-1 text-xs bg-violet-100 text-violet-700 px-2.5 py-0.5 rounded-full font-medium">{result.category}</span>
                )}
              </div>

              <div className="p-5 space-y-4">
                {/* What for */}
                {result.description && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="h-7 w-7 rounded-lg bg-blue-50 flex items-center justify-center">
                        <Info className="h-3.5 w-3.5 text-blue-600" />
                      </div>
                      <span className="font-heading font-semibold text-sm text-foreground">{texts.whatFor}</span>
                    </div>
                    <div className="bg-blue-50/50 rounded-xl p-3 border border-blue-100">
                      <p className="text-sm text-foreground/80 font-body leading-relaxed">{result.description}</p>
                    </div>
                  </div>
                )}

                {/* How to take */}
                {result.usage && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="h-7 w-7 rounded-lg bg-purple-50 flex items-center justify-center">
                        <Clock className="h-3.5 w-3.5 text-purple-600" />
                      </div>
                      <span className="font-heading font-semibold text-sm text-foreground">{texts.howToTake}</span>
                    </div>
                    <div className="bg-purple-50/50 rounded-xl p-3 border border-purple-100">
                      <p className="text-sm text-foreground/80 font-body leading-relaxed">{result.usage}</p>
                    </div>
                  </div>
                )}

                {/* Age groups */}
                {result.age_groups?.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="h-7 w-7 rounded-lg bg-green-50 flex items-center justify-center">
                        <Users className="h-3.5 w-3.5 text-green-600" />
                      </div>
                      <span className="font-heading font-semibold text-sm text-foreground">{texts.whoCanTake}</span>
                    </div>
                    <div className="space-y-2">
                      {result.age_groups.map((g, i) => (
                        <div key={i} className={`rounded-xl border-2 overflow-hidden ${g.allowed ? "border-green-200" : "border-red-200"}`}>
                          <div className={`flex items-center justify-between px-3 py-2 ${g.allowed ? "bg-green-50" : "bg-red-50"}`}>
                            <div className="flex items-center gap-2">
                              {g.allowed
                                ? <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                                : <XCircle className="h-3.5 w-3.5 text-red-500" />}
                              <span className="font-heading font-semibold text-sm">{g.age_range}</span>
                            </div>
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${g.allowed ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                              {g.allowed ? texts.allowed : texts.notAllowed}
                            </span>
                          </div>
                          {g.dosage && (
                            <div className="px-3 py-2">
                              <span className="text-xs text-muted-foreground">{texts.dosage}: </span>
                              <span className="text-sm font-medium text-foreground">{g.dosage}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Warnings */}
                {result.warnings && (
                  <div className="rounded-xl border-2 border-amber-200 bg-amber-50 p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="h-7 w-7 rounded-lg bg-amber-100 flex items-center justify-center">
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                      </div>
                      <span className="font-heading font-semibold text-sm text-foreground">{texts.warnings}</span>
                    </div>
                    <p className="text-sm text-foreground/80 font-body leading-relaxed">{result.warnings}</p>
                  </div>
                )}

                {/* Disclaimer */}
                <p className="text-xs text-muted-foreground font-body text-center pt-1">{texts.disclaimer}</p>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}