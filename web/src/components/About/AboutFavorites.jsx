import { motion } from "motion/react"

const favorites = [
  "Minimalista stílus",
  "Betonhatású falak",
  "Rozsdahatású falak",
  "Fémhatású falak",
  "Mikrocement",
  "Stencilek",
]

export default function AboutFavorites() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-[#f8f5ef] to-[#eee8df] px-6 pb-24 pt-28 lg:pb-32 lg:pt-44">
      {/* Felső ív */}
      <svg
        className="pointer-events-none absolute left-0 top-[-1px] z-10 h-10 w-full lg:h-24"
        viewBox="0 0 1920 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0 H1920 V45 Q960 255 0 45 Z" fill="#ffffff" />
      </svg>

      <div className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-[#dcebff]/30 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-[#c39d4a]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b39361]">
              Kedvenceim
            </span>
          </div>

          <h2 className="font-garamond text-4xl leading-[1.15] text-[#18263c] sm:text-5xl">
            Amit a legszívesebben <span className="italic text-[#b39361]">készítek</span>
          </h2>

          <p className="mt-6 text-[15px] leading-[1.9] text-[#64748b] sm:text-base">
            Kedvenceim közé tartoznak a minimalista stílusú, a beton-, rozsda-, fémhatású
            falak, a mikrocement, de szívesen dolgozom stencilekkel is. Kérj bátran egyedi
            ajánlatot, és varázsoljuk együtt még szebbé a tereidet!
          </p>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid grid-cols-2 gap-4"
        >
          {favorites.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-2xl border border-[#e8edf3] bg-white px-5 py-5 text-[15px] font-medium text-[#18263c] shadow-[0_10px_30px_rgba(24,38,60,0.06)]"
            >
              <span className="h-px w-5 shrink-0 bg-[#c39d4a]" />
              {item}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
