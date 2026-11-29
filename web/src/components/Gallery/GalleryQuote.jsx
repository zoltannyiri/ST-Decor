import { motion } from "motion/react"

export default function GalleryQuote() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-[#f8f5ef] to-[#eee8df] px-6 pb-24 pt-28 lg:pb-28 lg:pt-44">
      {/* Felső ív */}
      <svg
        className="pointer-events-none absolute left-0 top-[-1px] z-10 h-10 w-full lg:h-24"
        viewBox="0 0 1920 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0 H1920 V45 Q960 255 0 45 Z" fill="#ffffff" />
      </svg>

      <div className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-[#c39d4a]/10 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <p className="font-garamond text-3xl italic leading-snug text-[#18263c] sm:text-4xl">
          „Háromféle reakció létezik az alkotásokra: igen, nem és hűha.
          <span className="mt-2 block text-[#b39361]">A hűha a cél!”</span>
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-[#c39d4a]" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b39361]">
            Képgaléria
          </span>
          <span className="h-px w-10 bg-[#c39d4a]" />
        </div>
      </motion.div>
    </section>
  )
}
