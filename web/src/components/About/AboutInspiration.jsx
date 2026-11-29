import { motion } from "motion/react"
import { useNavigate } from "react-router-dom"

export default function AboutInspiration() {
  const navigate = useNavigate()

  return (
    <section className="relative overflow-hidden bg-linear-to-b from-[#f3f8ff] via-[#eef5fd] to-[#dcebff] px-6 pb-32 pt-28 lg:pb-48 lg:pt-44">
      {/* Felső ív */}
      <svg
        className="pointer-events-none absolute left-0 top-[-1px] z-10 h-10 w-full lg:h-24"
        viewBox="0 0 1920 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0 H1920 V45 Q960 255 0 45 Z" fill="#eee8df" />
      </svg>

      {/* Alsó ív */}
      <svg
        className="pointer-events-none absolute bottom-[-1px] left-0 z-10 h-10 w-full lg:h-24"
        viewBox="0 0 1920 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 110 Q960 -20 1920 110 L1920 160 L0 160 Z" fill="#ffffff" />
      </svg>

      <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-[#c39d4a]/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Logó */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="absolute -bottom-5 -left-5 h-full w-full rounded-[28px] border border-[#c39d4a]/40" />
          <div className="relative overflow-hidden rounded-[28px] border border-[#e8edf3] bg-white p-2.5 shadow-[0_22px_60px_rgba(24,38,60,0.12)] sm:p-3">
            <img
              src="/logo_rolam.webp"
              alt="ST Design Decor logó"
              loading="lazy"
              className="block aspect-square h-auto w-full rounded-[20px] object-cover"
            />
          </div>
        </motion.div>

        {/* Szöveg */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-[#c39d4a]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b39361]">
              Inspiráció
            </span>
          </div>

          <p className="border-l-2 border-[#c39d4a] pl-6 font-garamond text-3xl italic leading-snug text-[#18263c] sm:text-4xl">
            „Minden művész először egy amatőr volt..."
          </p>

          <div className="mt-8 space-y-5 text-[15px] leading-[1.9] text-[#64748b] sm:text-base">
            <p>
              Az évek során számos elégedett ügyféllel dolgoztam együtt, akiknél a személyre
              szabott, kreatív megoldások mindig különleges hangulatot teremtettek. Legyen szó
              egy letisztult nappaliról, egy bohém hálószobáról vagy egy gyerekszoba vidám
              színeiről, minden projektet úgy kezelek, mintha a saját otthonom lenne.
            </p>
            <p>
              Számomra a festés nem csupán munka, hanem művészet, amely életet lehel a falakba,
              és egyedivé varázsolja a tereket. Engedd, hogy együtt megvalósítsuk az
              elképzeléseidet, és olyan környezetet teremtsünk, amelyben igazán otthon érzed
              magad!
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="cursor-pointer group mt-9 inline-flex items-center gap-4 rounded-full bg-[#18263c] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_10px_30px_rgba(24,38,60,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#375074]"
          >
            Munkáim megtekintése
            <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
