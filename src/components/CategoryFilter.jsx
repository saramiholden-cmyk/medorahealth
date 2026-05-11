import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Pill, Thermometer, Heart, Flower2, Bug, Apple, Syringe, Package } from "lucide-react";

const categories = [
{ id: "all", de: "Alle", en: "All", icon: Package },
{ id: "Schmerzmittel", de: "Schmerzmittel", en: "Pain Relief", icon: Pill },
{ id: "Erkältung", de: "Erkältung", en: "Cold & Flu", icon: Thermometer },
{ id: "Magen-Darm", de: "Magen-Darm", en: "Digestive", icon: Heart },
{ id: "Allergie", de: "Allergie", en: "Allergy", icon: Flower2 },
{ id: "Fieber", de: "Fieber", en: "Fever", icon: Thermometer },
{ id: "Vitamine", de: "Vitamine", en: "Vitamins", icon: Apple },
{ id: "Antibiotika", de: "Antibiotika", en: "Antibiotics", icon: Syringe },
{ id: "Sonstiges", de: "Sonstiges", en: "Other", icon: Bug }];


export default function CategoryFilter({ lang, selected, onSelect }) {
  return (
    <ScrollArea className="w-full">
      <div className="flex gap-2 pb-2 px-1">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = selected === cat.id;
          return (
            <Button
              key={cat.id}
              variant={isActive ? "default" : "outline"}
              size="sm"
              onClick={() => onSelect(cat.id)} className="bg-[#6184c2] text-primary-foreground px-3 text-xs font-body rounded-full inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-primary/90 h-8 gap-2 whitespace-nowrap transition-all shadow-md">





              
              <Icon className="h-3.5 w-3.5" />
              {lang === "de" ? cat.de : cat.en}
            </Button>);

        })}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>);

}