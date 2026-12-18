import { motion } from "motion/react"

const MINUP_EMBED_URL = "https://app.minup.io/embed/stipkovits-timea"
const MINUP_BOOK_URL = "https://app.minup.io/book/stipkovits-timea"

export default function UpcomingDatesSection() {
  const scrollToContact = () =>
    document.getElementById("kapcsolat")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })

  return (
    <section
      id="idopontok"
      className="relative scroll-mt-20 overflow-hidden bg-linear-to-b from-[#fdfaf5] via-[#f8f5ef] to-[#eee8df] px-6 pb-20 pt-28 lg:pb-24 lg:pt-40"
    >
      {/* Felső ív a válogatott munkák felől */}
      <svg
        className="pointer-events-none absolute left-0 top-[-1px] z-10 h-10 w-full lg:h-24"
        viewBox="0 0 1920 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0 H1920 V45 Q960 255 0 45 Z" fill="#eee8df" />
      </svg>

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center lg:mb-14"
        >

          <h2 className="font-display text-4xl leading-[1.12] tracking-tight text-[#b39361] sm:text-5xl">
            Következő időpontok
          </h2>
        </motion.div>

        {/* Minup beágyazott foglaló kártya */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-[28px] border border-[#ebe3d5] bg-white shadow-[0_18px_55px_rgba(24,38,60,0.08)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#18263c] px-6 py-4 text-white sm:px-8">
            
            <a href={MINUP_BOOK_URL} target="_blank" rel="noopener noreferrer" 
              className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-neutral-200 bg-white px-3.5 
                text-sm font-medium whitespace-nowrap text-neutral-950 shadow-xs transition-colors duration-150 hover:bg-neutral-50 focus-visible:outline-2 
                focus-visible:outline-offset-2 focus-visible:outline-zinc-950 active:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-50 aria-busy:cursor-progress 
                aria-disabled:cursor-not-allowed aria-disabled:opacity-50 motion-safe:active:translate-y-px motion-reduce:transition-none dark:border-neutral-700 
                dark:bg-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800 dark:focus-visible:outline-zinc-50 dark:active:bg-neutral-700">Foglalás az eredeti oldalon
              <svg className="size-4 shrink-0 text-neutral-600 dark:text-neutral-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          </div>

          <iframe
            title="Stipkovits Tímea - Online időpontfoglalás"
            src={MINUP_EMBED_URL}
            loading="lazy"
            className="block h-[680px] w-full border-0 bg-white sm:h-[740px]"
          />
        </motion.div>

        {/* Egyedi dekorfal ajánlatkérés sáv */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[22px] border border-[#e6dccb] bg-white/80 px-6 py-5 text-center backdrop-blur sm:flex-row sm:px-8 sm:text-left">
          <p className="text-sm leading-relaxed text-[#475569]">
            <span className="font-semibold text-[#18263c]">Egyedi dekorfal kivitelezést</span>{" "}
            tervezel otthonodba vagy üzletedbe? Egyeztessünk közvetlenül!
          </p>

          <button
            type="button"
            onClick={scrollToContact}
            className="cursor-pointer shrink-0 inline-flex items-center gap-2.5 rounded-full border border-[#18263c]/25 bg-white px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#18263c] transition-all duration-300 hover:border-[#c39d4a] hover:text-[#b39361]"
          >
            Ajánlatkérés
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  )
}
