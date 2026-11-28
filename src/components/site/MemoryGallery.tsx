import { motion, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { galleryItems } from "@/lib/months";
import { SectionTitle } from "./Decor";

export function MemoryGallery() {
  const { t, lang } = useLang();
  const [index, setIndex] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  const close = () => setIndex(null);
  const next = () => setIndex((i) => (i === null ? i : (i + 1) % galleryItems.length));
  const prev = () =>
    setIndex((i) => (i === null ? i : (i - 1 + galleryItems.length) % galleryItems.length));

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  const active = index === null ? null : galleryItems[index];

  return (
    <section id="memories" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title={t("galleryTitle")} eyebrow={t("gallerySub")} />

        <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 [&>*]:mb-3 sm:[&>*]:mb-4">
          {galleryItems.map((item, i) => (
            <motion.button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              className="card-lux group block w-full overflow-hidden rounded-2xl p-2 text-left transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={item.image}
                  alt={lang === "te" ? item.te : item.en}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{
                    aspectRatio:
                      item.span === "tall" ? "3 / 4" : item.span === "wide" ? "4 / 3" : "1 / 1",
                    objectPosition: "50% 35%",
                  }}
                />
              </div>
              <p className="text-muted-foreground px-1 pt-2 pb-1 text-[11px] sm:text-xs">
                {lang === "te" ? item.te : item.en}
              </p>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className={`fixed inset-0 z-90 flex items-center justify-center p-4 lang-${lang}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            onTouchStart={(e) => {
              touchX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const start = touchX.current;
              const end = e.changedTouches[0]?.clientX;
              if (start === null || end === undefined) return;
              if (end - start > 50) prev();
              else if (start - end > 50) next();
            }}
          >
            <div
              className="absolute inset-0 backdrop-blur-lg"
              style={{ background: "color-mix(in oklab, var(--foreground) 60%, transparent)" }}
            />
            <button
              onClick={close}
              aria-label={t("close")}
              className="absolute top-5 right-5 z-10 rounded-full p-2"
              style={{ background: "color-mix(in oklab, var(--ivory) 85%, transparent)" }}
            >
              <X className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous"
              className="absolute left-3 z-10 rounded-full p-2"
              style={{ background: "color-mix(in oklab, var(--ivory) 85%, transparent)" }}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next"
              className="absolute right-3 z-10 rounded-full p-2"
              style={{ background: "color-mix(in oklab, var(--ivory) 85%, transparent)" }}
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.figure
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl text-center"
            >
              <img
                src={active.image}
                alt={lang === "te" ? active.te : active.en}
                className="max-h-[78vh] w-full rounded-2xl object-contain"
              />
              <figcaption
                className="mt-3 text-sm"
                style={{ color: "var(--ivory)" }}
              >
                {lang === "te" ? active.te : active.en}
              </figcaption>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
