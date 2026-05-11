import { useState, useRef } from "react";
import { useOutletContext, Link } from "react-router-dom";
import { invokeLLM, fileToBase64 } from "@/api/aiClient";
import { Camera, Upload, ArrowLeft, Loader2, ScanLine, Users, Clock, Info, AlertTriangle, RefreshCw, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const t = {
  de: {
    title: "Medikament scannen",
    subtitle: "Foto aufnehmen oder hochladen – auch einzelne Pillen erkennbar",
    takePhoto: "Foto aufnehmen",
    upload: "Bild hochladen",
    scanning: "Analysiere Medikament...",
    scanAgain: "Erneut scannen",
    back: "Zurück",
    notFound: "Medikament nicht erkannt",
    notFoundSub: "Versuche ein klareres Foto. Bei einzelnen Pillen: Halte die Kamera nah ran, damit Aufschrift/Farbe/Form erkennbar sind.",
    whatFor: "Wofür ist es?",
    howToTake: "So einnehmen",
    whoCanTake: "Wer kann es nehmen & wie viel?",
    warnings: "Warnhinweise",
    allowed: "✓ Geeignet",
    notAllowed: "✗ Nicht geeignet",
    dosage: "Dosierung",
    tip: "Verpackung, Blister, Flasche oder einzelne Pille fotografieren",
  },
  en: {
    title: "Scan Medicine",
    subtitle: "Take a photo or upload – even bare pills can be identified",
    takePhoto: "Take Photo",
    upload: "Upload Image",
    scanning: "Analyzing medicine...",
    scanAgain: "Scan Again",
    back: "Back",
    notFound: "Medicine not recognized",
    notFoundSub: "Try a clearer photo. For bare pills: get close so the imprint, color and shape are visible.",
    whatFor: "What is it for?",
    howToTake: "How to take it",
    whoCanTake: "Who can take it & how much?",
    warnings: "Warnings",
    allowed: "✓ Suitable",
    notAllowed: "✗ Not suitable",
    dosage: "Dosage",
    tip: "Photograph packaging, blister pack, bottle, or a bare pill",
  },
};

const PILL_PROMPT = (lang) => `You are a world-class pharmaceutical expert and medicine identification specialist.

Carefully analyze this image. It could be:
1. A medicine box or carton with brand name and text
2. A blister pack (foil with pills inside)
3. A medicine bottle with a label
4. A package insert or leaflet
5. A BARE PILL or TABLET or CAPSULE with no packaging

For bare pills (case 5), identify using ALL available clues:
- Imprint codes stamped on the pill (e.g. "L484", "M365", "IP465", "44 175", "Watson 349") — these are the most reliable identifiers
- Shape: round, oval, oblong, capsule-shaped, diamond, triangle, etc.
- Color(s): single color, bi-colored, striped, speckled
- Score lines (lines across the pill for splitting)
- Coating: film-coated, sugar-coated, gelatin capsule
- Size: small, medium, large

Use your pharmaceutical knowledge to give the best possible identification even for bare pills.

Respond in ${lang === "de" ? "German" : "English"}.

Return JSON:
{
  "found": true or false,
  "name": "medicine name",
  "category": "medicine category",
  "description": "what it is used for, 2-3 sentences",
  "usage": "how and when to take it, 2-3 sentences",
  "warnings": "key warnings, 2-3 sentences",
  "age_groups": [
    { "age_range": "age group", "dosage": "dosage info", "allowed": true or false }
  ]
}

Set found=false only if you truly cannot identify any medicine.`;

export default function MedicineScan() {
  const { lang } = useOutletContext();
  const texts = t[lang];
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const analyzeImage = async (file) => {
    setScanning(true);
    setResult(null);

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    // Convert image to base64 in the browser, send directly to LLM.
    // No file storage server needed — the image goes straight to the
    // vision-capable LLM in the same request.
    const { base64, mediaType } = await fileToBase64(file);

    const data = await invokeLLM({
      prompt: PILL_PROMPT(lang),
      image_base64: base64,
      image_media_type: mediaType,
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
    setScanning(false);
  };

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) analyzeImage(file);
  };

  const reset = () => {
    setResult(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (cameraInputRef.current) cameraInputRef.current.value = "";
  };

  return (
    <div className="space-y-4 pb-8">
      <Link to="/">
        <Button variant="ghost" size="sm" className="gap-2 font-body text-muted-foreground hover:text-foreground -ml-2">
          <ArrowLeft className="h-4 w-4" />
          {texts.back}
        </Button>
      </Link>

      <div className="text-center space-y-2 pb-2">
        <div className="bg-[#6184c2] mb-3 rounded-2xl inline-flex items-center justify-center h-16 w-16">
          <ScanLine className="h-8 w-8 text-white" />
        </div>
        <h2 className="font-heading font-bold text-2xl text-foreground">{texts.title}</h2>
        <p className="text-muted-foreground font-body text-sm">{texts.subtitle}</p>
      </div>

      <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFile} />
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />

      {!scanning && !result && (
        <div className="bg-accent/50 rounded-2xl p-6 border border-border/50 text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={() => cameraInputRef.current?.click()}
              className="bg-[#6184c2] hover:bg-[#5070b0] active:scale-95 text-white gap-2 rounded-full px-6 h-12 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <Camera className="h-5 w-5" />
              {texts.takePhoto}
            </Button>
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="gap-2 rounded-full px-6 h-12 border-[#6184c2] text-[#6184c2]"
            >
              <Upload className="h-5 w-5" />
              {texts.upload}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground font-body">{texts.tip}</p>
        </div>
      )}

      {scanning && (
        <div className="bg-card rounded-2xl border border-border/50 p-10 text-center space-y-4">
          {preview && (
            <img src={preview} alt="scan" className="w-32 h-32 object-cover rounded-xl mx-auto border border-border/50" />
          )}
          <Loader2 className="h-8 w-8 text-[#6184c2] animate-spin mx-auto" />
          <p className="text-muted-foreground font-body text-sm">{texts.scanning}</p>
        </div>
      )}

      {result && !scanning && (
        <div className="space-y-4">
          {preview && (
            <div className="flex items-center gap-3 bg-card rounded-xl border border-border/50 p-3">
              <img src={preview} alt="scan" className="w-14 h-14 object-cover rounded-lg border border-border/50 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-heading font-semibold text-foreground text-sm">{result.found ? result.name : texts.notFound}</p>
                {result.found && result.category && (
                  <Badge variant="secondary" className="mt-1 text-xs">{result.category}</Badge>
                )}
              </div>
              <Button variant="ghost" size="sm" onClick={reset} className="text-muted-foreground rounded-full">
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
          )}

          {!result.found ? (
            <div className="bg-card rounded-2xl border border-border/50 p-8 text-center space-y-3">
              <div className="h-14 w-14 rounded-2xl bg-muted flex items-center justify-center mx-auto">
                <ScanLine className="h-7 w-7 text-muted-foreground" />
              </div>
              <p className="font-heading font-semibold text-foreground">{texts.notFound}</p>
              <p className="text-muted-foreground font-body text-sm">{texts.notFoundSub}</p>
              <Button onClick={reset} className="bg-[#6184c2] hover:bg-[#5070b0] text-white gap-2 rounded-full mt-2">
                <RefreshCw className="h-4 w-4" />
                {texts.scanAgain}
              </Button>
            </div>
          ) : (
            <>
              {result.description && (
                <div className="bg-card rounded-2xl border border-border/50 p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-9 w-9 rounded-xl bg-blue-50 flex items-center justify-center">
                      <Info className="h-4 w-4 text-blue-600" />
                    </div>
                    <h3 className="font-heading font-bold text-base text-foreground">{texts.whatFor}</h3>
                  </div>
                  <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-100">
                    <p className="text-sm text-foreground/80 font-body leading-relaxed">{result.description}</p>
                  </div>
                </div>
              )}

              {result.usage && (
                <div className="bg-card rounded-2xl border border-border/50 p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-9 w-9 rounded-xl bg-purple-50 flex items-center justify-center">
                      <Clock className="h-4 w-4 text-purple-600" />
                    </div>
                    <h3 className="font-heading font-bold text-base text-foreground">{texts.howToTake}</h3>
                  </div>
                  <div className="bg-purple-50/50 rounded-xl p-4 border border-purple-100">
                    <p className="text-sm text-foreground/80 font-body leading-relaxed">{result.usage}</p>
                  </div>
                </div>
              )}

              {result.age_groups?.length > 0 && (
                <div className="bg-card rounded-2xl border border-border/50 p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-9 w-9 rounded-xl bg-green-50 flex items-center justify-center">
                      <Users className="h-4 w-4 text-green-600" />
                    </div>
                    <h3 className="font-heading font-bold text-base text-foreground">{texts.whoCanTake}</h3>
                  </div>
                  <div className="space-y-2">
                    {result.age_groups.map((g, i) => (
                      <div key={i} className={`rounded-xl border-2 overflow-hidden ${g.allowed ? "border-green-200" : "border-red-200"}`}>
                        <div className={`flex items-center justify-between px-4 py-2.5 ${g.allowed ? "bg-green-50" : "bg-red-50"}`}>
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
                          <div className="px-4 py-2.5">
                            <span className="text-xs text-muted-foreground uppercase tracking-wide">{texts.dosage}: </span>
                            <span className="text-sm font-medium text-foreground">{g.dosage}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {result.warnings && (
                <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-9 w-9 rounded-xl bg-amber-100 flex items-center justify-center">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                    </div>
                    <h3 className="font-heading font-bold text-base text-foreground">{texts.warnings}</h3>
                  </div>
                  <div className="bg-white/60 rounded-xl p-4 border border-amber-200">
                    <p className="text-sm text-foreground/80 font-body leading-relaxed">{result.warnings}</p>
                  </div>
                </div>
              )}

              <Button onClick={reset} variant="outline" className="w-full gap-2 rounded-full border-[#6184c2] text-[#6184c2]">
                <RefreshCw className="h-4 w-4" />
                {texts.scanAgain}
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  );
}