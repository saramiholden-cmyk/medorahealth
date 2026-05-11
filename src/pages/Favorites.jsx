import { useState, useEffect } from "react";
import { useOutletContext, Link } from "react-router-dom";
import { MedicineDB } from "@/api/medicineDB";
import { useQuery } from "@tanstack/react-query";
import { Heart, Clock, Trash2, Pill, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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
  Schmerzmittel: "bg-blue-100 text-blue-700",
  Erkältung: "bg-orange-100 text-orange-700",
  "Magen-Darm": "bg-green-100 text-green-700",
  Allergie: "bg-pink-100 text-pink-700",
  Fieber: "bg-red-100 text-red-700",
  Vitamine: "bg-yellow-100 text-yellow-700",
  Antibiotika: "bg-purple-100 text-purple-700",
  Sonstiges: "bg-gray-100 text-gray-700",
};

const FAVORITES_KEY = "mediguide_favorites";
const HISTORY_KEY = "mediguide_history";

export function addToHistory(medicineId) {
  const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  const filtered = history.filter(id => id !== medicineId);
  filtered.unshift(medicineId);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered.slice(0, 20)));
}

export function toggleFavorite(medicineId) {
  const favs = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
  const idx = favs.indexOf(medicineId);
  if (idx === -1) favs.push(medicineId);
  else favs.splice(idx, 1);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
  return idx === -1;
}

export function isFavorite(medicineId) {
  const favs = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
  return favs.includes(medicineId);
}

const t = {
  de: {
    favorites: "Favoriten",
    history: "Zuletzt angesehen",
    empty: "Keine Favoriten",
    emptySub: "Tippe auf das Herz bei einem Medikament um es hier zu speichern",
    emptyHistory: "Noch keine Medikamente angesehen",
    clear: "Verlauf löschen",
  },
  en: {
    favorites: "Favorites",
    history: "Recently Viewed",
    empty: "No favorites yet",
    emptySub: "Tap the heart on any medicine to save it here",
    emptyHistory: "No medicines viewed yet",
    clear: "Clear history",
  },
};

function MiniMedicineCard({ medicine, lang, onRemove, showRemove }) {
  const name = lang === "de" ? medicine.name_de : medicine.name_en;
  const catLabel = lang === "de" ? medicine.category : (categoryTranslations[medicine.category] || medicine.category);

  return (
    <div className="flex items-center gap-3 bg-card rounded-xl border border-border/50 p-3 shadow-sm">
      <Link to={`/medicine/${medicine.id}`} className="flex-1 flex items-center gap-3 min-w-0">
        <div className="h-10 w-10 rounded-xl bg-[#6184c2]/10 flex items-center justify-center flex-shrink-0">
          <Pill className="h-5 w-5 text-[#6184c2]" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-heading font-semibold text-sm text-foreground truncate">{name}</p>
          <Badge variant="secondary" className={`text-xs mt-0.5 ${categoryColors[medicine.category] || "bg-gray-100 text-gray-700"}`}>
            {catLabel}
          </Badge>
        </div>
        <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
      </Link>
      {showRemove && (
        <Button variant="ghost" size="icon" onClick={() => onRemove(medicine.id)} className="rounded-full text-muted-foreground hover:text-red-500 flex-shrink-0 h-8 w-8">
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      )}
    </div>
  );
}

export default function Favorites() {
  const { lang } = useOutletContext();
  const texts = t[lang];
  const [tab, setTab] = useState("favorites");
  const [favoriteIds, setFavoriteIds] = useState(() => JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]"));
  const [historyIds, setHistoryIds] = useState(() => JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"));

  const { data: medicines } = useQuery({
    queryKey: ["medicines"],
    queryFn: () => MedicineDB.list(),
  });

  const favMedicines = medicines?.filter(m => favoriteIds.includes(m.id)) || [];
  const historyMedicines = medicines
    ? historyIds.map(id => medicines.find(m => m.id === id)).filter(Boolean)
    : [];

  const removeFavorite = (id) => {
    toggleFavorite(id);
    setFavoriteIds(JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]"));
  };

  const clearHistory = () => {
    localStorage.setItem(HISTORY_KEY, "[]");
    setHistoryIds([]);
  };

  return (
    <div className="space-y-5 pb-8">
      <div className="text-center space-y-1 pt-2">
        <div className="bg-[#6184c2] mb-3 rounded-2xl inline-flex items-center justify-center h-14 w-14">
          <Heart className="h-7 w-7 text-white" />
        </div>
        <h2 className="font-heading font-bold text-2xl text-foreground">{lang === "de" ? "Gespeichert" : "Saved"}</h2>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-muted rounded-full p-1">
        <button
          onClick={() => setTab("favorites")}
          className={`flex-1 flex items-center justify-center gap-2 text-sm font-body font-medium py-2 rounded-full transition-all ${tab === "favorites" ? "bg-white shadow text-foreground" : "text-muted-foreground"}`}
        >
          <Heart className="h-4 w-4" /> {texts.favorites}
        </button>
        <button
          onClick={() => setTab("history")}
          className={`flex-1 flex items-center justify-center gap-2 text-sm font-body font-medium py-2 rounded-full transition-all ${tab === "history" ? "bg-white shadow text-foreground" : "text-muted-foreground"}`}
        >
          <Clock className="h-4 w-4" /> {texts.history}
        </button>
      </div>

      {tab === "favorites" && (
        <div className="space-y-2">
          {favMedicines.length === 0 ? (
            <div className="bg-card rounded-2xl border border-border/50 p-10 text-center space-y-2">
              <Heart className="h-10 w-10 text-muted-foreground mx-auto" />
              <p className="font-heading font-semibold text-foreground">{texts.empty}</p>
              <p className="text-muted-foreground font-body text-sm">{texts.emptySub}</p>
            </div>
          ) : (
            favMedicines.map(m => (
              <MiniMedicineCard key={m.id} medicine={m} lang={lang} onRemove={removeFavorite} showRemove />
            ))
          )}
        </div>
      )}

      {tab === "history" && (
        <div className="space-y-2">
          {historyMedicines.length > 0 && (
            <div className="flex justify-end">
              <Button variant="ghost" size="sm" onClick={clearHistory} className="text-muted-foreground gap-1.5 text-xs">
                <Trash2 className="h-3.5 w-3.5" />
                {texts.clear}
              </Button>
            </div>
          )}
          {historyMedicines.length === 0 ? (
            <div className="bg-card rounded-2xl border border-border/50 p-10 text-center space-y-2">
              <Clock className="h-10 w-10 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground font-body text-sm">{texts.emptyHistory}</p>
            </div>
          ) : (
            historyMedicines.map(m => (
              <MiniMedicineCard key={m.id} medicine={m} lang={lang} showRemove={false} />
            ))
          )}
        </div>
      )}
    </div>
  );
}