import { AnimatePresence, motion } from "motion/react";
import { useLang } from "@/lib/i18n";
import { photos } from "@/lib/photos";
import { Multiline, Petals } from "./Decor";

export function InvitationPopup({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t, lang } = useLang();

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="invite"
          className={`fixed inset-0 z-100 flex items-start justify-center overflow-y-auto px-3 py-6 sm:items-center lang-${lang}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7 } }}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0"
            style={{ background: "var(--gradient-veil)" }}
            aria-hidden
          />
          <Petals count={18} />

          <motion.div
            className="card-lux relative mx-auto w-full max-w-md rounded-[1.75rem] px-4 py-6 text-center sm:rounded-[2rem] sm:px-8 sm:py-8"
            initial={{ scale: 0.88, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.82, opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-3 rounded-[1.6rem] border"
              style={{ borderColor: "color-mix(in oklab, var(--gold) 55%, transparent)" }}
            />

            <p className="text-muted-foreground relative text-[13px] leading-6 sm:text-base sm:leading-7">
              <Multiline text={t("popupTop")} />
            </p>

            <motion.div
              className="relative mx-auto mt-5 h-44 w-36 overflow-hidden sm:mt-6 rounded-[7rem_7rem_1.5rem_1.5rem] border-2 sm:h-64 sm:w-52"
              style={{ borderColor: "var(--gold)", boxShadow: "var(--shadow-lift)" }}
              initial={{ scale: 1.08, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.35, duration: 1 }}
            >
              <img
                src={photos.jeep}
                alt={t("name")}
                className="h-full w-full object-cover"
                style={{ objectPosition: "60% 30%" }}
                fetchPriority="high"
              />
            </motion.div>

            <h1 className="mt-5 text-4xl leading-tight font-semibold sm:mt-6 sm:text-6xl">
              <span className="shimmer-gold">{t("name")}</span>
            </h1>
            <p className="script text-rose mt-1 text-xl sm:text-2xl">{t("firstBirthday")}</p>

            <div className="mt-4 flex items-center justify-center gap-3">
              <span className="gold-line w-10" />
              <span className="text-gold">✦</span>
              <span className="gold-line w-10" />
            </div>

            <p className="mt-4 text-base font-medium sm:text-lg">{t("date")}</p>
            <p className="text-muted-foreground text-sm sm:text-base">{t("place")}</p>

            <p className="text-foreground/80 mt-5 text-[13px] leading-6 sm:text-sm sm:leading-7">
              <Multiline text={t("grandparents")} />
            </p>
            <p className="text-muted-foreground mt-3 text-[13px] leading-6 sm:text-sm sm:leading-7">
              <Multiline text={t("parents")} />
            </p>

            <button
              onClick={onClose}
              className="mt-6 w-full rounded-full px-6 py-3 text-sm font-medium sm:text-base transition-transform duration-300 hover:scale-[1.03]"
              style={{
                background: "var(--gradient-gold)",
                color: "oklch(0.28 0.05 30)",
                boxShadow: "var(--shadow-lift)",
              }}
            >
              {t("openInvite")}
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
