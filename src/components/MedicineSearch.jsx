import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const t = {
  de: { placeholder: "Medikament suchen..." },
  en: { placeholder: "Search medicine..." },
};

export default function MedicineSearch({ lang, search, setSearch }) {
  return (
    <div className="relative w-full max-w-md mx-auto">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={t[lang].placeholder}
        className="pl-12 pr-4 h-12 rounded-full bg-card border-border/50 shadow-sm font-body text-base focus-visible:ring-primary/30"
      />
    </div>
  );
}