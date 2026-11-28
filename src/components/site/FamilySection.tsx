import { motion } from "motion/react";
import { useLang } from "@/lib/i18n";
import { photos } from "@/lib/photos";
import { SectionTitle } from "./Decor";

export function FamilySection() {
  const { t } = useLang();

  const cards = [
    { img: photos.parents, caption: t("momCard"), pos: "50% 30%" },
    { img: photos.familyPortrait, caption: t("dadCard"), pos: "50% 25%" },
    { img: photos.celebration, caption: t("familyCard"), pos: "50% 35%" },
  ];

  return (
    <section id="family" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title={t("familyTitle")} eyebrow={t("familySub")} />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="card-lux mx-auto max-w-3xl overflow-hidden rounded-[1.75rem] p-2 sm:rounded-[2rem] sm:p-3"
        >
          <img
            src={photos.celebration}
            alt={t("familyCard")}
            loading="lazy"
            className="max-h-[52vh] w-full rounded-[1.4rem] object-contain sm:max-h-[70vh] sm:rounded-[1.6rem]"
          />
        </motion.div>


        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {cards.map((c, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="card-lux group overflow-hidden rounded-3xl p-2.5 transition-transform sm:p-3 duration-500 hover:-translate-y-1.5"
            >
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={c.img}
                  alt={c.caption}
                  loading="lazy"
                  className="aspect-3/4 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: c.pos }}
                />
              </div>
              <figcaption className="text-foreground/80 px-2 py-4 text-center text-sm">
                {c.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
