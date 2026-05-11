import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, ShieldCheck, ShieldAlert } from "lucide-react";

const categoryColors = {
  Schmerzmittel: "bg-blue-100 text-blue-700",
  Erkältung: "bg-orange-100 text-orange-700",
  "Magen-Darm": "bg-green-100 text-green-700",
  Allergie: "bg-pink-100 text-pink-700",
  Fieber: "bg-red-100 text-red-700",
  Vitamine: "bg-yellow-100 text-yellow-700",
  Antibiotika: "bg-purple-100 text-purple-700",
  Sonstiges: "bg-gray-100 text-gray-700",
};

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

export default function MedicineCard({ medicine, lang }) {
  const name = lang === "de" ? medicine.name_de : medicine.name_en;
  const desc = lang === "de" ? medicine.description_de : medicine.description_en;
  const catLabel = lang === "de" ? medicine.category : (categoryTranslations[medicine.category] || medicine.category);
  
  const ageGroups = medicine.age_groups || [];
  const allAllowed = ageGroups.length > 0 && ageGroups.every(g => g.allowed);
  const someRestricted = ageGroups.some(g => !g.allowed);

  return (
    <Link to={`/medicine/${medicine.id}`} className="block group">
      <div className="bg-card rounded-xl border border-border/50 p-5 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 group-hover:-translate-y-0.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className={`text-xs font-medium ${categoryColors[medicine.category] || "bg-gray-100 text-gray-700"}`}>
                {catLabel}
              </Badge>
              {allAllowed && (
                <ShieldCheck className="h-4 w-4 text-green-500" />
              )}
              {someRestricted && !allAllowed && (
                <ShieldAlert className="h-4 w-4 text-amber-500" />
              )}
            </div>
            <h3 className="font-heading font-semibold text-lg text-foreground truncate">{name}</h3>
            {desc && (
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2 font-body">{desc}</p>
            )}
            {ageGroups.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {ageGroups.map((g, i) => (
                  <span
                    key={i}
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      g.allowed
                        ? "bg-green-50 text-green-700 border border-green-200"
                        : "bg-red-50 text-red-600 border border-red-200"
                    }`}
                  >
                    {lang === "de" ? g.age_range_de : g.age_range_en}
                  </span>
                ))}
              </div>
            )}
          </div>
          <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors mt-1 flex-shrink-0" />
        </div>
      </div>
    </Link>
  );
}