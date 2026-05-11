import { Outlet, useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { useState } from "react";
import LanguageToggle from "./LanguageToggle";
import { Pill, Home, ScanLine, Zap, Calculator, Heart, Menu, X } from "lucide-react";

const t = {
  de: { title: "MediGuide", subtitle: "Dein Medizin-Ratgeber" },
  en: { title: "MediGuide", subtitle: "Your Medicine Guide" }
};

const navItems = (lang) => [
  { path: "/", icon: Home, label: lang === "de" ? "Startseite" : "Home" },
  { path: "/scan", icon: ScanLine, label: lang === "de" ? "Scannen" : "Scan" },
  { path: "/interactions", icon: Zap, label: lang === "de" ? "Wechselwirkungen" : "Interactions" },
  { path: "/dosage", icon: Calculator, label: lang === "de" ? "Dosierung" : "Dosage" },
  { path: "/favorites", icon: Heart, label: lang === "de" ? "Gespeichert" : "Favorites" },
];

export default function Layout() {
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "de");

  const handleSetLang = (l) => {
    localStorage.setItem("lang", l);
    setLang(l);
  };
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const items = navItems(lang);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-[#6184c2] rounded-xl h-10 w-10 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <Pill className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-heading font-bold text-lg leading-tight text-foreground">
                {t[lang].title}
              </h1>
              <p className="text-xs text-muted-foreground font-body">
                {t[lang].subtitle}
              </p>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <LanguageToggle lang={lang} setLang={handleSetLang} />
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-xl hover:bg-accent transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {/* Mobile nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border/50 bg-card/95 backdrop-blur-xl">
            <nav className="max-w-6xl mx-auto px-4 py-2 flex flex-col gap-1">
              {items.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-body text-sm font-medium active:scale-95 ${
                      isActive
                        ? "bg-[#6184c2] text-white shadow-sm"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      <div className="flex flex-1 max-w-6xl mx-auto w-full px-4 py-6 gap-6">
        {/* Sidebar — desktop only */}
        <aside
          className="hidden md:flex flex-col gap-1 flex-shrink-0 w-14 hover:w-52 transition-all duration-300 ease-in-out group"
        >
          <nav className="sticky top-24 space-y-1">
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 rounded-xl transition-all duration-200 font-body text-sm font-medium active:scale-95 px-3 py-3 overflow-hidden ${
                    isActive
                      ? "bg-[#6184c2] text-white shadow-md"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                  title={item.label}
                >
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  <span className="whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-100">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <Outlet context={{ lang, setLang: handleSetLang }} />
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-4">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center">
          <p className="text-xs text-muted-foreground font-body">
            {lang === "de"
              ? "⚠️ Diese App ersetzt keinen Arztbesuch. Bei Fragen wenden Sie sich an Ihren Arzt oder Apotheker."
              : "⚠️ This app does not replace medical advice. Consult your doctor or pharmacist if in doubt."}
          </p>
        </div>
      </footer>
    </div>
  );
}