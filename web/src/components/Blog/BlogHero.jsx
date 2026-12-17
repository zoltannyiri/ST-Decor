import { motion } from "motion/react"
import { blogPosts } from "./blogPosts"

export default function BlogHero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="home"
      className="relative isolate w-full overflow-hidden bg-linear-to-br from-[#fdfaf5] via-[#f7f2ea] to-[#ebe0cf] pb-28 pt-36 lg:pb-40 lg:pt-44"
    >
      <div className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#eee8df]/70 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 top-36 h-96 w-96 rounded-full bg-[#ebe0cf]/70 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        <div className="mb-6 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-[#c39d4a]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6c82a8]">
            Blog · ST Design Decor
          </span>
          <span className="h-px w-10 bg-[#c39d4a]" />
        </div>

        <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.06] tracking-[-0.035em] text-[#18263c]">
          Fali dekorfestés
          <span className="mt-1 block italic text-[#b39361]">
            Technikák, trendek és előnyök!
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-[1.9] text-[#64748b] sm:text-lg">
          Inspirációk, gyakorlati ápolási tanácsok és a legújabb falfestési irányzatok egy
          helyen — hogy könnyebben megálmodhasd otthonod vagy üzleted egyedi hangulatát.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollTo("cikkek")}
            className="cursor-pointer group inline-flex items-center gap-4 rounded-full bg-[#18263c] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_10px_30px_rgba(24,38,60,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#375074]"
          >
            Cikkek böngészése ({blogPosts.length})
            <span className="text-xl transition-transform duration-300 group-hover:translate-y-1">↓</span>
          </button>

          <button
            type="button"
            onClick={() => scrollTo("kapcsolat")}
            className="cursor-pointer rounded-full border border-[#18263c]/20 bg-white/60 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#18263c] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-[#c39d4a] hover:text-[#b39361]"
          >
            Kérdezz tőlem
          </button>
        </div>
      </motion.div>

      <svg
        className="pointer-events-none absolute bottom-[-1px] left-0 z-20 h-10 w-full lg:h-24"
        viewBox="0 0 1920 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 110 Q960 -20 1920 110 L1920 160 L0 160 Z" fill="#fdfaf5" />
      </svg>
    </section>
  )
}
