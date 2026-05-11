import { useState, useEffect } from "react";
import { useOutletContext, useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { MedicineDB } from "@/api/medicineDB";
import {
  ArrowLeft, AlertTriangle,
  Loader2, Pill, Clock, Users, CheckCircle2, XCircle, Info, Heart
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toggleFavorite, isFavorite, addToHistory } from "./Favorites";

const categoryTranslations = {
  Schmerzmittel: "Pain Relief",
  Erkältung: "Cold & Flu",
  "Magen-Darm": "Digestive",
  Allergie: "Allergy",
  Fieber: "Fever",
  Vitamine: "Vitamins",
  Antibiotika: "Antibiotics",
  Sonstiges: "Other",
};

const categoryColors = {
  Schmerzmittel: "bg-blue-100 text-blue-700 border-blue-200",
  Erkältung: "bg-orange-100 text-orange-700 border-orange-200",
  "Magen-Darm": "bg-green-100 text-green-700 border-green-200",
  Allergie: "bg-pink-100 text-pink-700 border-pink-200",
  Fieber: "bg-red-100 text-red-700 border-red-200",
  Vitamine: "bg-yellow-100 text-yellow-700 border-yellow-200",
  Antibiotika: "bg-purple-100 text-purple-700 border-purple-200",
  Sonstiges: "bg-gray-100 text-gray-700 border-gray-200",
};

const t = {
  de: {
    back: "Zurück",
    usage: "Wofür ist es?",
    usageSubtitle: "Anwendungsgebiet",
    ageAndDosage: "Wer darf es nehmen & wie viel?",
    ageSubtitle: "Altersgruppen & Dosierung",
    allowed: "✓ Geeignet",
    notAllowed: "✗ Nicht geeignet",
    dosage: "Dosierung",
    warnings: "Wichtige Warnhinweise",
    warningSubtitle: "Bitte vor der Einnahme lesen",
    notFound: "Medikament nicht gefunden",
    loading: "Lade...",
    howToTake: "So einnehmen",
  },
  en: {
    back: "Back",
    usage: "What is it for?",
    usageSubtitle: "Indication",
    ageAndDosage: "Who can take it & how much?",
    ageSubtitle: "Age groups & dosage",
    allowed: "✓ Suitable",
    notAllowed: "✗ Not suitable",
    dosage: "Dosage",
    warnings: "Important Warnings",
    warningSubtitle: "Please read before taking",
    notFound: "Medicine not found",
    loading: "Loading...",
    howToTake: "How to take",
  },
};

function SectionHeader({ icon: Icon, color, title, subtitle }) {
  return (
    <div className="flex items-start gap-3 mb-4">
      <div className={`h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h2 className="font-heading font-bold text-lg text-foreground leading-tight">{title}</h2>
        {subtitle && <p className="text-xs text-muted-foreground font-body mt-0.5">{subtitle}</p>}
      </div>
    </div>
  );
}

function AgeGroupCard({ group, lang, texts }) {
  const ageRange = lang === "de" ? group.age_range_de : group.age_range_en;
  const dosage = lang === "de" ? group.dosage_de : group.dosage_en;

  return (
    <div className={`rounded-xl border-2 overflow-hidden transition-all ${
      group.allowed ? "border-green-200 bg-white" : "border-red-200 bg-white"
    }`}>
      <div className={`flex items-center justify-between px-4 py-2.5 ${
        group.allowed ? "bg-green-50" : "bg-red-50"
      }`}>
        <div className="flex items-center gap-2">
          <Users className={`h-4 w-4 ${group.allowed ? "text-green-600" : "text-red-500"}`} />
          <span className="font-heading font-semibold text-sm text-foreground">{ageRange}</span>
        </div>
        <div className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${
          group.allowed ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
        }`}>
          {group.allowed
            ? <><CheckCircle2 className="h-3 w-3" /> {texts.allowed}</>
            : <><XCircle className="h-3 w-3" /> {texts.notAllowed}</>
          }
        </div>
      </div>
      {dosage && (
        <div className="px-4 py-3 flex items-start gap-2">
          <div className={`h-6 w-6 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 ${
            group.allowed ? "bg-green-100" : "bg-red-100"
          }`}>
            <Pill className={`h-3.5 w-3.5 ${group.allowed ? "text-green-600" : "text-red-500"}`} />
          </div>
          <div>
            <span className="text-xs text-muted-foreground font-body uppercase tracking-wide">{texts.dosage}</span>
            <p className="text-sm font-medium text-foreground font-body mt-0.5">{dosage}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MedicineDetail() {
  const { lang } = useOutletContext();
  const { id } = useParams();
  const texts = t[lang];
  const [fav, setFav] = useState(false);

  useEffect(() => {
    if (id) {
      addToHistory(id);
      setFav(isFavorite(id));
    }
  }, [id]);

  const handleToggleFav = () => {
    toggleFavorite(id);
    setFav(isFavorite(id));
  };

  const { data: medicines, isLoading } = useQuery({
    queryKey: ["medicines"],
    queryFn: () => MedicineDB.list(),
  });

  const medicine = medicines?.find((m) => m.id === id);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
        <p className="text-muted-foreground font-body text-sm">{texts.loading}</p>
      </div>
    );
  }

  if (!medicine) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center">
          <Pill className="h-8 w-8 text-muted-foreground" />
        </div>
        <p className="font-heading font-semibold text-foreground">{texts.notFound}</p>
        <Link to="/"><Button variant="outline" className="rounded-full gap-2 font-body"><ArrowLeft className="h-4 w-4" />{texts.back}</Button></Link>
      </div>
    );
  }

  const name = lang === "de" ? medicine.name_de : medicine.name_en;
  const desc = lang === "de" ? medicine.description_de : medicine.description_en;
  const usage = lang === "de" ? medicine.usage_de : medicine.usage_en;
  const warnings = lang === "de" ? medicine.warnings_de : medicine.warnings_en;
  const catLabel = lang === "de" ? medicine.category : (categoryTranslations[medicine.category] || medicine.category);
  const ageGroups = medicine.age_groups || [];
  const allowedCount = ageGroups.filter(g => g.allowed).length;
  const catColor = categoryColors[medicine.category] || "bg-gray-100 text-gray-700 border-gray-200";

  return (
    <div className="space-y-4 pb-8">
      {/* Back + Favorite */}
      <div className="flex items-center justify-between">
        <Link to="/">
          <Button variant="ghost" size="sm" className="gap-2 font-body text-muted-foreground hover:text-foreground -ml-2">
            <ArrowLeft className="h-4 w-4" />
            {texts.back}
          </Button>
        </Link>
        <button
          onClick={handleToggleFav}
          className={`p-2 rounded-full transition-colors ${fav ? "text-red-500" : "text-muted-foreground hover:text-red-400"}`}
        >
          <Heart className={`h-6 w-6 ${fav ? "fill-red-500" : ""}`} />
        </button>
      </div>

      {/* Hero Header */}
      <div className="bg-card rounded-2xl border border-border/50 p-6 shadow-sm">
        <Badge className={`mb-3 text-xs font-medium border ${catColor}`} variant="outline">
          {catLabel}
        </Badge>
        <h1 className="font-heading font-bold text-2xl sm:text-3xl text-foreground">{name}</h1>
        {desc && (
          <p className="text-muted-foreground font-body mt-2 leading-relaxed text-sm sm:text-base">{desc}</p>
        )}
        {ageGroups.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border/50">
            <div className="flex items-center gap-1.5 bg-muted rounded-full px-3 py-1.5">
              <Users className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs font-medium text-foreground font-body">
                {allowedCount}/{ageGroups.length} {lang === "de" ? "Gruppen geeignet" : "groups suitable"}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* What is it for */}
      {desc && (
        <div className="bg-card rounded-2xl border border-border/50 p-6 shadow-sm">
          <SectionHeader icon={Info} color="bg-blue-50 text-blue-600" title={texts.usage} subtitle={texts.usageSubtitle} />
          <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-100">
            <p className="text-foreground/80 font-body leading-relaxed text-sm">{desc}</p>
          </div>
        </div>
      )}

      {/* How to take */}
      {usage && (
        <div className="bg-card rounded-2xl border border-border/50 p-6 shadow-sm">
          <SectionHeader icon={Clock} color="bg-purple-50 text-purple-600" title={texts.howToTake} subtitle={lang === "de" ? "Einnahmehinweis" : "Instructions"} />
          <div className="bg-purple-50/50 rounded-xl p-4 border border-purple-100">
            <p className="text-foreground/80 font-body leading-relaxed text-sm">{usage}</p>
          </div>
        </div>
      )}

      {/* Age & Dosage */}
      {ageGroups.length > 0 && (
        <div className="bg-card rounded-2xl border border-border/50 p-6 shadow-sm">
          <SectionHeader icon={Users} color="bg-green-50 text-green-600" title={texts.ageAndDosage} subtitle={texts.ageSubtitle} />
          <div className="space-y-3">
            {ageGroups.map((group, i) => (
              <AgeGroupCard key={i} group={group} lang={lang} texts={texts} />
            ))}
          </div>
        </div>
      )}

      {/* Warnings */}
      {warnings && (
        <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-6">
          <SectionHeader icon={AlertTriangle} color="bg-amber-100 text-amber-600" title={texts.warnings} subtitle={texts.warningSubtitle} />
          <div className="bg-white/60 rounded-xl p-4 border border-amber-200">
            <p className="text-foreground/80 font-body leading-relaxed text-sm">{warnings}</p>
          </div>
        </div>
      )}
    </div>
  );
}