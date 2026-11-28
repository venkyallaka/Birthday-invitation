import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { photos } from "@/lib/photos";
import { Petals } from "./Decor";

export function Hero() {
  const { t } = useLang();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pt-28 pb-14 sm:pt-24 sm:pb-16"
    >
      <Petals count={16} />

      <motion.div style={{ y, opacity: fade }} className="relative mx-auto max-w-5xl">
        <div className="grid items-center gap-8 sm:gap-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
            className="text-center md:text-left"
          >
            <p className="text-muted-foreground text-sm">{t("heroSmall")}</p>
            <h1 className="mt-3 text-5xl leading-[1.08] font-semibold sm:text-6xl md:text-7xl">
              <span className="shimmer-gold">{t("name")}</span>
            </h1>
            <p className="mt-3 text-lg sm:text-2xl">{t("heroSub")}</p>

            <div className="mt-5 flex items-center justify-center gap-3 md:justify-start">
              <span className="gold-line w-14" />
              <span className="text-gold">✦</span>
              <span className="gold-line w-14" />
            </div>

            <p className="mt-4 text-sm font-medium sm:text-base">
              {t("date")} • {t("place")}
            </p>

            <button
              onClick={() =>
                document.getElementById("months")?.scrollIntoView({ behavior: "smooth" })
              }
              className="mt-7 rounded-full px-6 py-3 text-sm transition-transform duration-300 hover:scale-105"
              style={{ background: "var(--gradient-gold)", color: "oklch(0.28 0.05 30)" }}
            >
              {t("heroCta")}
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="relative mx-auto w-full max-w-[16rem] sm:max-w-sm"
          >
            <div
              aria-hidden
              className="absolute -inset-3 rounded-[2.5rem] opacity-60 blur-xl"
              style={{ background: "var(--gradient-gold)" }}
            />
            <div
              className="relative overflow-hidden rounded-[2rem] border-2"
              style={{ borderColor: "var(--gold)", boxShadow: "var(--shadow-lift)" }}
            >
              <img
                src={photos.jeep}
                alt={t("name")}
                width={1200}
                height={800}
                fetchPriority="high"
                className="aspect-4/5 w-full object-cover"
                style={{ objectPosition: "62% 30%" }}
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
