import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Baby, CalendarHeart, MapPin, Users } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { photos } from "@/lib/photos";
import { Divider, Multiline, Petals, SectionTitle } from "./Decor";

/* ---------------- From our hearts ---------------- */
export function FromOurHearts() {
  const { t } = useLang();
  const lines = t("heartsBody").split("\n");

  return (
    <section className="relative overflow-hidden px-4 py-20 sm:py-28">
      <Petals count={10} />
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
          className="card-lux overflow-hidden rounded-[2rem] p-3"
        >
          <img
            src={photos.sunglasses}
            alt={t("name")}
            loading="lazy"
            className="aspect-3/4 w-full rounded-[1.6rem] object-cover"
            style={{ objectPosition: "50% 30%" }}
          />
        </motion.div>

        <div className="text-center md:text-left">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            <span className="shimmer-gold">{t("heartsTitle")}</span>
          </h2>
          <Divider className="!py-4" />
          <div className="space-y-1">
            {lines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="text-foreground/85 text-[15px] leading-8"
              >
                {line || "\u00A0"}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Countdown ---------------- */
const TARGET = new Date("2026-09-20T00:00:00+05:30").getTime();

export function Countdown() {
  const { t } = useLang();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = now === null ? 0 : Math.max(0, TARGET - now);
  const arrived = now !== null && diff === 0;
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);

  const cells: [number, string][] = [
    [d, t("days")],
    [h, t("hours")],
    [m, t("minutes")],
    [s, t("seconds")],
  ];

  return (
    <section className="relative px-4 py-16">
      <div className="mx-auto max-w-3xl text-center">
        {arrived ? (
          <p className="text-2xl font-semibold sm:text-3xl">
            <span className="shimmer-gold">{t("today")}</span>
          </p>
        ) : (
          <>
            <p className="text-muted-foreground text-sm">
              {t("countdownTitle")}
            </p>
            <div className="mt-6 grid grid-cols-4 gap-2 sm:gap-4">
              {cells.map(([value, label]) => (
                <div key={label} className="card-lux rounded-2xl px-2 py-4">
                  <p className="text-2xl font-semibold sm:text-4xl">
                    <span className="shimmer-gold">
                      {now === null ? "--" : String(value).padStart(2, "0")}
                    </span>
                  </p>
                  <p className="text-muted-foreground mt-1 text-[10px] sm:text-xs">{label}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

/* ---------------- Birthday details ---------------- */
export function BirthdayDetails() {
  const { t } = useLang();

  const rows = [
    { Icon: Baby, text: t("detailsBaby") },
    { Icon: CalendarHeart, text: t("date") },
    { Icon: MapPin, text: t("detailsPlace") },
    { Icon: Users, text: t("parents") },
  ];

  return (
    <section id="details" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionTitle title={t("detailsTitle")} />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="card-lux relative rounded-[1.75rem] px-4 py-8 sm:rounded-[2rem] sm:px-10 sm:py-10"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-3 rounded-[1.6rem] border"
            style={{ borderColor: "color-mix(in oklab, var(--gold) 55%, transparent)" }}
          />
          <div className="relative grid gap-6 sm:grid-cols-2 sm:gap-8">
            {rows.map(({ Icon, text }, i) => (
              <div key={i} className="text-center">
                <Icon className="text-gold-deep mx-auto h-6 w-6" strokeWidth={1.4} />
                <p className="mt-3 text-[15px] leading-7">
                  <Multiline text={text} />
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Birthday banner / collage ---------------- */
export function BirthdayBanner() {
  const { t } = useLang();
  const collage = [photos.summer, photos.chef, photos.sunglasses, photos.jeep];

  return (
    <section className="relative px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9 }}
        className="card-lux relative mx-auto max-w-5xl overflow-hidden rounded-[1.75rem] px-3 py-10 sm:rounded-[2rem] sm:px-10 sm:py-12"
      >
        <Petals count={10} />
        <div className="relative grid items-center gap-5 sm:gap-8 md:grid-cols-[1fr_auto_1fr]">
          <div className="grid grid-cols-2 gap-3">
            {collage.slice(0, 2).map((src, i) => (
              <img
                key={i}
                src={src}
                alt={t("name")}
                loading="lazy"
                className="aspect-3/4 w-full rounded-2xl border object-cover"
                style={{ borderColor: "var(--gold)", objectPosition: "50% 30%" }}
              />
            ))}
          </div>

          <div className="text-center">
            <p className="shimmer-gold text-6xl leading-none font-semibold sm:text-8xl">1</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-[0.14em] sm:text-4xl sm:tracking-[0.2em]">
              MOKSHASRI
            </h3>
            <p className="script text-rose mt-1 text-2xl sm:text-3xl">ONEderful Year</p>
            <p className="text-muted-foreground mt-2 text-xs tracking-[0.2em] sm:text-sm sm:tracking-[0.3em]">
              {t("bannerDate")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {collage.slice(2).map((src, i) => (
              <img
                key={i}
                src={src}
                alt={t("name")}
                loading="lazy"
                className="aspect-3/4 w-full rounded-2xl border object-cover"
                style={{ borderColor: "var(--gold)", objectPosition: "55% 30%" }}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------- Grand invitation ---------------- */
export function InvitationSection() {
  const { t } = useLang();

  return (
    <section className="relative px-4 py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9 }}
        className="card-lux relative mx-auto max-w-3xl rounded-[1.75rem] px-4 py-10 text-center sm:rounded-[2.5rem] sm:px-12 sm:py-12"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-4 rounded-[2rem] border"
          style={{ borderColor: "color-mix(in oklab, var(--gold) 55%, transparent)" }}
        />
        <div className="relative">
          <p className="text-gold text-2xl">❁</p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            <span className="shimmer-gold">{t("inviteTitle")}</span>
          </h2>
          <Divider className="!py-5" />
          <p className="text-foreground/85 text-sm leading-7 sm:text-[15px] sm:leading-8">
            <Multiline text={t("inviteBody")} />
          </p>
          <Divider className="!py-6" />
          <p className="text-[15px] leading-8">
            <Multiline text={t("inviteGrand")} />
          </p>
          <p className="text-muted-foreground mt-6 text-sm leading-7">
            <Multiline text={t("parents")} />
          </p>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function Footer() {
  const { t } = useLang();

  return (
    <footer className="relative overflow-hidden px-4 pt-16 pb-12">
      <Petals count={8} />
      <div className="relative mx-auto max-w-xl text-center">
        <div
          className="mx-auto h-28 w-28 overflow-hidden rounded-full border-2 sm:h-36 sm:w-36"
          style={{ borderColor: "var(--gold)", boxShadow: "var(--shadow-lift)" }}
        >
          <img
            src={photos.summer}
            alt={t("name")}
            loading="lazy"
            className="h-full w-full object-cover"
            style={{ objectPosition: "50% 30%" }}
          />
        </div>
        <p className="mt-6 text-base leading-7 sm:text-lg sm:leading-8">
          <Multiline text={t("footerLine")} />
        </p>
        <p className="text-muted-foreground mt-3 text-xs tracking-[0.2em] sm:text-sm sm:tracking-[0.3em]">{t("bannerDate")}</p>
        <Divider />
        <p className="text-foreground/80 text-sm leading-7">
          <Multiline text={t("inviteGrand")} />
        </p>
        <p className="script text-rose mt-6 text-2xl leading-8">
          <Multiline text={t("footerLove")} />
        </p>
        <p className="text-gold mt-4 text-xl">♥</p>
      </div>
    </footer>
  );
}
