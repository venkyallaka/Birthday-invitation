import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { months, type MonthEntry } from "@/lib/months";
import { SectionTitle } from "./Decor";

function MonthCard({
  entry,
  index,
  onOpen,
}: {
  entry: MonthEntry;
  index: number;
  onOpen: () => void;
}) {
  const { t, lang } = useLang();
  const grow = 0.86 + (index / (months.length - 1)) * 0.14;
  const last = entry.month === 12;

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
      style={{ ["--grow" as string]: grow }}
      className="card-lux group relative w-full overflow-hidden rounded-3xl p-2.5 text-left sm:p-3 transition-transform duration-500 hover:-translate-y-1.5"
    >
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="script text-rose text-2xl">
          {last ? "1" : String(entry.month).padStart(2, "0")}
        </span>
        <span className="text-muted-foreground text-[11px]">
          {last ? t("firstBirthday") : `${t("monthLabel")} ${entry.month}`}
        </span>
        <span className="text-gold">{entry.icon}</span>
      </div>

      <div
        className="overflow-hidden rounded-2xl"
        style={{ aspectRatio: last ? "4 / 3" : "3 / 4" }}
      >
        {entry.image ? (
          <img
            src={entry.image}
            alt={`${t("monthLabel")} ${entry.month}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            style={{ objectPosition: "50% 35%" }}
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-2 text-center"
            style={{ background: "color-mix(in oklab, var(--blush) 40%, var(--ivory))" }}
          >
            <span className="text-gold text-3xl">{entry.icon}</span>
            <span className="text-muted-foreground px-4 text-xs">{t("photoSoon")}</span>
          </div>
        )}
      </div>

      <p className="px-1 pt-4 text-sm leading-6">
        {lang === "te" ? entry.captionTe : entry.captionEn}
      </p>
      <p className="text-muted-foreground px-1 pt-1 pb-2 text-xs">
        {lang === "te" ? entry.memoryTe : entry.memoryEn}
      </p>
    </motion.button>
  );
}

export function MonthTimeline() {
  const { t, lang } = useLang();
  const [active, setActive] = useState<MonthEntry | null>(null);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? months : months.slice(0, 6);

  return (
    <section id="months" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title={t("monthsTitle")} eyebrow={t("monthsSub")} />

        <div className="relative">
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 lg:block"
            style={{
              background:
                "linear-gradient(180deg, transparent, color-mix(in oklab, var(--gold) 70%, transparent), transparent)",
            }}
          />
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {visible.map((m, i) => (
              <MonthCard key={m.month} entry={m} index={i} onOpen={() => setActive(m)} />
            ))}
          </div>
        </div>

        {!showAll ? (
          <div className="mt-10 text-center">
            <button
              onClick={() => setShowAll(true)}
              className="rounded-full px-7 py-3 text-sm transition-transform duration-300 hover:scale-105"
              style={{ background: "var(--gradient-gold)", color: "oklch(0.28 0.05 30)" }}
            >
              {t("viewAll")}
            </button>
          </div>
        ) : null}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className={`fixed inset-0 z-90 flex items-center justify-center overflow-y-auto p-4 lang-${lang}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <div
              className="absolute inset-0 backdrop-blur-md"
              style={{ background: "color-mix(in oklab, var(--foreground) 45%, transparent)" }}
            />
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="card-lux relative w-full max-w-lg rounded-[1.75rem] p-3 text-center sm:rounded-[2rem] sm:p-4"
            >
              <button
                onClick={() => setActive(null)}
                aria-label={t("close")}
                className="absolute top-3 right-3 z-10 rounded-full p-2"
                style={{ background: "color-mix(in oklab, var(--ivory) 85%, transparent)" }}
              >
                <X className="h-4 w-4" />
              </button>

              {active.image ? (
                <img
                  src={active.image}
                  alt={`${t("monthLabel")} ${active.month}`}
                  className="max-h-[52vh] w-full rounded-2xl object-cover sm:max-h-[62vh]"
                />
              ) : (
                <div className="text-muted-foreground flex h-48 items-center justify-center text-sm">
                  {t("photoSoon")}
                </div>
              )}

              <p className="script text-rose mt-4 text-3xl">
                {active.month === 12 ? "One" : String(active.month).padStart(2, "0")}
              </p>
              <p className="mt-1 text-base">
                {lang === "te" ? active.captionTe : active.captionEn}
              </p>
              <p className="text-muted-foreground mt-1 pb-2 text-sm">
                {lang === "te" ? active.memoryTe : active.memoryEn}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
