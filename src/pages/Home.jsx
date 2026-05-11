import { useState, useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { MedicineDB } from "@/api/medicineDB";
import MedicineSearch from "../components/MedicineSearch";
import CategoryFilter from "../components/CategoryFilter";
import MedicineCard from "../components/MedicineCard";
import { Pill, Loader2 } from "lucide-react";

const t = {
  de: {
    hero: "Finde das richtige Medikament",
    heroSub: "Einfach suchen – Alter, Dosierung & Anwendung auf einen Blick",
    empty: "Keine Medikamente gefunden",
    emptySub: "Versuche einen anderen Suchbegriff oder Kategorie",
    loading: "Lade Medikamente...",
    count: (n) => `${n} Medikament${n !== 1 ? "e" : ""} gefunden`
  },
  en: {
    hero: "Find the right medicine",
    heroSub: "Simply search – age, dosage & usage at a glance",
    empty: "No medicines found",
    emptySub: "Try a different search term or category",
    loading: "Loading medicines...",
    count: (n) => `${n} medicine${n !== 1 ? "s" : ""} found`
  }
};

export default function Home() {
  const { lang } = useOutletContext();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const texts = t[lang];

  const { data: medicines, isLoading } = useQuery({
    queryKey: ["medicines"],
    queryFn: () => MedicineDB.list()
  });

  const filtered = useMemo(() => {
    if (!medicines) return [];
    return medicines.filter((m) => {
      const name = (lang === "de" ? m.name_de : m.name_en) || "";
      const desc = (lang === "de" ? m.description_de : m.description_en) || "";
      const matchSearch =
      !search ||
      name.toLowerCase().includes(search.toLowerCase()) ||
      desc.toLowerCase().includes(search.toLowerCase());
      const matchCat = category === "all" || m.category === category;
      return matchSearch && matchCat;
    });
  }, [medicines, search, category, lang]);

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="text-center space-y-2 pt-4 pb-2">
        <div className="bg-[#6184c2] mb-3 rounded-2xl inline-flex items-center justify-center h-16 w-16">
          <Pill className="bg-transparent text-[hsl(var(--card))] lucide lucide-pill h-8 w-8" />
        </div>
        <h2 className="font-heading font-bold text-2xl sm:text-3xl text-foreground">
          {texts.hero}
        </h2>
        <p className="text-muted-foreground font-body text-sm sm:text-base max-w-md mx-auto">
          {texts.heroSub}
        </p>
      </div>

      {/* Search */}
      <MedicineSearch lang={lang} search={search} setSearch={setSearch} />

      {/* Categories */}
      <CategoryFilter lang={lang} selected={category} onSelect={setCategory} />

      {/* Results */}
      {isLoading ?
      <div className="flex flex-col items-center justify-center py-16 gap-3">
          <Loader2 className="h-8 w-8 text-primary animate-spin" />
          <p className="text-muted-foreground font-body text-sm">{texts.loading}</p>
        </div> :
      filtered.length === 0 ?
      <div className="flex flex-col items-center justify-center py-16 gap-2">
          <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mb-2">
            <Pill className="h-8 w-8 text-muted-foreground" />
          </div>
          <p className="font-heading font-semibold text-foreground">{texts.empty}</p>
          <p className="text-muted-foreground font-body text-sm">{texts.emptySub}</p>
        </div> :

      <div>
          <p className="text-xs text-muted-foreground font-body mb-3">
            {texts.count(filtered.length)}
          </p>
          <div className="space-y-3">
            {filtered.map((m) =>
          <MedicineCard key={m.id} medicine={m} lang={lang} />
          )}
          </div>
        </div>
      }
    </div>);

}