import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export default function LanguageToggle({ lang, setLang }) {
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setLang(lang === "de" ? "en" : "de")}
      className="gap-2 font-body rounded-full px-4 border-primary/20 hover:bg-accent"
    >
      <Globe className="h-4 w-4 text-primary" />
      <span className="font-medium">{lang === "de" ? "EN" : "DE"}</span>
    </Button>
  );
}