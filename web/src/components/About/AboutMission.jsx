import { motion } from "motion/react"

const values = [
  { title: "Precizitás", text: "Minden munkámnál a részletekre is odafigyelek." },
  { title: "Minőségi anyagok", text: "Két nagy olasz gyártó prémium anyagait használom." },
  { title: "Egyéniség", text: "A végeredmény valóban tükrözze az egyéniségedet." },
]

export default function AboutMission() {
  return (
    <section className="relative overflow-hidden bg-[#fdfaf5] px-6 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#c39d4a]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#b39361]">
              Küldetésem
            </span>
            <span className="h-px w-10 bg-[#c39d4a]" />
          </div>

          <h2 className="font-display text-4xl leading-[1.15] tracking-tight text-[#18263c] sm:text-5xl">
            Egyedivé és stílusossá varázsolni <span className="italic text-[#b39361]">a falaidat</span>
          </h2>

          <p className="mx-auto mt-7 max-w-3xl text-[15px] leading-[1.9] text-[#64748b] sm:text-base">
            Legyen szó modern mintákról, klasszikus dekorációkról vagy akár egyedi
            elképzelésekről, kreativitásommal és szakértelmemmel segítek megvalósítani
            álmaidat. Minden munkám során fontosnak tartom a precizitást, a minőségi anyagok
            használatát és azt, hogy a végeredmény valóban tükrözze az egyéniségedet.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="rounded-[24px] border border-[#ebe3d5] bg-linear-to-br from-[#faf7f2] to-[#f1eadf] p-8 shadow-[0_12px_35px_rgba(24,38,60,0.06)]"
            >
              <span className="font-display text-3xl italic text-[#c39d4a]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-2xl text-[#18263c]">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#64748b]">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
