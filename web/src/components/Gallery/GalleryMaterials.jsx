import { motion } from "motion/react"

const materials = ["Kő", "Beton", "Márvány", "Fa", "Rozsda", "Fém", "Bársony", "Selyem"]

const styles = [
  "Modern vagy klasszikus",
  "Visszafogott, elegáns vagy extravagáns",
  "Minden stílushoz tökéletesen illeszkedik",
]

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
}

export default function GalleryMaterials() {
  return (
    <section className="relative overflow-hidden bg-[#fdfaf5] px-6 pb-16 pt-12 lg:pb-24 lg:pt-16">
      <div className="mx-auto max-w-6xl">
        <motion.div {...fadeUp} transition={{ duration: 0.7 }} className="mx-auto max-w-2xl text-center">
          {/* <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#c39d4a]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#b39361]">
              Anyagok és hatások
            </span>
            <span className="h-px w-10 bg-[#c39d4a]" />
          </div> */}

          <h2 className="font-display text-4xl leading-[1.15] tracking-tight text-[#18263c] sm:text-5xl">
            Színek, formák végtelen világa<span className="italic text-[#b39361]"></span>
          </h2>
        </motion.div>

        {/* Bento rács */}
        <div className="mt-14 grid gap-5 lg:grid-cols-6">
          {/* Anyagok */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6 }}
            className="rounded-[28px] border border-[#ebe3d5] bg-linear-to-br from-[#faf7f2] to-[#f1eadf] p-8 shadow-[0_12px_35px_rgba(24,38,60,0.06)] sm:p-10 lg:col-span-4"
          >
            <p className="max-w-xl text-[15px] leading-[1.9] text-[#64748b] sm:text-base">
              Fantasztikus anyagok, melyekkel létrehozható a kő, beton, márvány, fa, rozsda és
              fém hatás. De akár a bársony, selyem is tapinthatóvá válik a falfelületeken.
            </p>

            <ul className="mt-8 flex flex-wrap gap-2.5">
              {materials.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className="rounded-full border border-[#e6dccb] bg-white px-5 py-2.5 text-[13px] font-medium text-[#18263c] shadow-[0_6px_18px_rgba(24,38,60,0.05)]"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Stílusok */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="rounded-[28px] border border-[#ece5d9] bg-linear-to-br from-[#f8f5ef] to-[#eee8df] p-8 shadow-[0_12px_35px_rgba(24,38,60,0.05)] sm:p-10 lg:col-span-2"
          >
            <h3 className="font-display text-2xl text-[#18263c] sm:text-3xl">Bármilyen stílusban</h3>

            <ul className="mt-5 space-y-3">
              {styles.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.7] text-[#64748b]">
                  <span className="mt-3 h-px w-5 shrink-0 bg-[#c39d4a]" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Csempe helyett */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="relative overflow-hidden rounded-[28px] bg-[#18263c] p-8 text-white shadow-[0_18px_45px_rgba(24,38,60,0.18)] sm:p-10 lg:col-span-6"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#c39d4a]/15 blur-[80px]" />

            <div className="relative grid items-center gap-6 lg:grid-cols-[1fr_1fr] lg:gap-14">
              <h3 className="font-display text-3xl leading-tight sm:text-4xl">
                Unod a csempét és valami igazán különlegesre vágysz?
                {/* <span className="italic text-[#e3c883]"></span> */}
              </h3>

              <div className="space-y-4 text-[15px] leading-[1.8] text-white/75">
                <p>
                  Konyhában, fürdőszobában is megvalósítható! Akár bontás nélkül, a meglévő
                  burkolatra.
                </p>
                <p>
                  Ha érdekel hogyan, és te is szeretnéd feldobni otthonod, irodád, üzlethelyiséged
                  egy személyedre szabott egyedi dekorfallal, keress elérhetőségeink valamelyikén.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
