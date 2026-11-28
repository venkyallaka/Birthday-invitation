import { useEffect, useState } from "react";
import { Menu, X, Heart } from "lucide-react";
import { useLang, type TranslationKey } from "@/lib/i18n";

const links: { id: string; key: TranslationKey }[] = [
  { id: "home", key: "navHome" },
  { id: "family", key: "navFamily" },
  { id: "months", key: "navMonths" },
  { id: "memories", key: "navMemories" },
  { id: "details", key: "navDetails" },
];

export function Navbar({ onOpenInvitation }: { onOpenInvitation: () => void }) {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "backdrop-blur-md" : ""
      }`}
      style={
        solid
          ? {
              background: "color-mix(in oklab, var(--ivory) 82%, transparent)",
              borderBottom: "1px solid color-mix(in oklab, var(--gold) 35%, transparent)",
            }
          : undefined
      }
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3">
        <button onClick={() => go("home")} className="script text-rose shrink-0 truncate text-xl sm:text-2xl">
          {t("name")}
        </button>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="story-link text-foreground/80 hover:text-foreground text-sm transition-colors"
            >
              {t(l.key)}
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div
            className="flex items-center rounded-full border px-1 py-0.5 text-[11px] sm:text-xs"
            style={{ borderColor: "color-mix(in oklab, var(--gold) 55%, transparent)" }}
          >
            <button
              onClick={() => setLang("te")}
              className={`rounded-full px-2 py-1 transition-colors ${
                lang === "te" ? "text-primary-foreground" : "text-muted-foreground"
              }`}
              style={lang === "te" ? { background: "var(--gradient-gold)", color: "oklch(0.28 0.05 30)" } : undefined}
            >
              తెలుగు
            </button>
            <button
              onClick={() => setLang("en")}
              className={`rounded-full px-2 py-1 transition-colors ${
                lang === "en" ? "" : "text-muted-foreground"
              }`}
              style={lang === "en" ? { background: "var(--gradient-gold)", color: "oklch(0.28 0.05 30)" } : undefined}
            >
              English
            </button>
          </div>

          <button
            onClick={onOpenInvitation}
            className="hidden items-center gap-1 rounded-full px-3 py-1.5 text-xs sm:flex"
            style={{ background: "var(--gradient-gold)", color: "oklch(0.28 0.05 30)" }}
          >
            {t("navInvite")} <Heart className="h-3 w-3" />
          </button>

          <button
            className="-mr-1 p-1 lg:hidden"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div
          className="animate-fade-in border-t px-4 pb-5 backdrop-blur-md lg:hidden"
          style={{
            background: "color-mix(in oklab, var(--ivory) 94%, transparent)",
            borderColor: "color-mix(in oklab, var(--gold) 35%, transparent)",
          }}
        >
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="block w-full py-3 text-left text-base"
            >
              {t(l.key)}
            </button>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              onOpenInvitation();
            }}
            className="mt-2 w-full rounded-full py-2.5 text-sm"
            style={{ background: "var(--gradient-gold)", color: "oklch(0.28 0.05 30)" }}
          >
            {t("navInvite")} ♡
          </button>
        </div>
      ) : null}
    </header>
  );
}
