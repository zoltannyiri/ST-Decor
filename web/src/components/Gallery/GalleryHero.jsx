import { motion, useReducedMotion } from "motion/react"
import { galleryImages } from "./galleryImages"

const strip = galleryImages.slice(0, 14)

export default function GalleryHero() {
  const reduceMotion = useReducedMotion()

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="home"
      className="relative isolate w-full overflow-hidden bg-linear-to-br from-[#fdfaf5] via-[#f7f2ea] to-[#ebe0cf] pb-24 pt-32 lg:pb-36 lg:pt-36"
    >
      <div className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#eee8df]/70 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-[#ebe0cf]/70 blur-[100px]" />

      {/* Felső kéthasábos rész: profil3.webp + bevezető */}
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10">
        {/* Portrékép */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-sm sm:max-w-md lg:mx-0 lg:max-w-[430px]"
        >
          <div className="pointer-events-none absolute -bottom-4 -left-4 h-full w-full rounded-[28px] border border-[#c39d4a]/40 sm:-bottom-5 sm:-left-5" />

          <div className="relative rounded-[28px] border border-white/80 bg-white/85 p-2.5 shadow-[0_24px_65px_rgba(24,38,60,0.14)] backdrop-blur sm:p-3">
            <div className="overflow-hidden rounded-[20px] bg-[#eee8df]">
              <img
                src="/profil3.webp"
                alt="Stipkovits Tímea dekorfal mintával"
                className="aspect-[3/4] h-full w-full object-cover object-[center_45%]"
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            className="absolute -bottom-4 right-3 flex items-center gap-3 rounded-2xl border border-[#ebe3d5] bg-white/95 px-4 py-3 shadow-[0_14px_35px_rgba(24,38,60,0.12)] backdrop-blur sm:-right-5 sm:px-5"
          >
            <span className="font-display text-3xl italic leading-none text-[#c39d4a]">
              {galleryImages.length}
            </span>
            <span className="text-[10px] font-semibold uppercase leading-snug tracking-[0.18em] text-[#18263c]">
              egyedi
              <span className="block text-[#6c82a8]">alkotás</span>
            </span>
          </motion.div>
        </motion.div>

        {/* Szöveg */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center lg:text-left"
        >
          <div className="mb-6 flex items-center justify-center gap-4 lg:justify-start">
            <span className="h-px w-10 bg-[#c39d4a]" />
            {/* <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6c82a8]">
              Galéria
            </span> */}
          </div>

          <h1 className="font-display text-[clamp(2.6rem,5.2vw,4.4rem)] leading-[1.05] tracking-[-0.035em] text-[#18263c]">
            Dekorfalak
            <span className="block italic text-[#b39361]">képekben</span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-base font-medium leading-relaxed text-[#375074] sm:text-lg lg:mx-0">
            Köszönöm, hogy felkerested az oldalam!
          </p>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-[1.9] text-[#64748b] sm:text-base lg:mx-0">
            Néhány képben próbálom átadni a dekorfalak hangulatát, persze ez igazán csak
            élőben lehetséges.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <button
              type="button"
              onClick={() => scrollTo("kepek")}
              className="cursor-pointer group inline-flex items-center gap-4 rounded-full bg-[#18263c] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_10px_30px_rgba(24,38,60,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#375074]"
            >
              Képek megtekintése
              <span className="text-xl transition-transform duration-300 group-hover:translate-y-1">↓</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo("kapcsolat")}
              className="cursor-pointer rounded-full border border-[#18263c]/20 bg-white/60 px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#18263c] backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-[#c39d4a] hover:text-[#b39361]"
            >
              Ajánlatkérés
            </button>
          </div>
        </motion.div>
      </div>

      {/* Végtelenített képsáv */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
        className="relative z-10 mt-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] lg:mt-20"
        aria-hidden="true"
      >
        <motion.div
          className="flex w-max"
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 70, ease: "linear", repeat: Infinity }}
        >
          {[...strip, ...strip].map((image, index) => (
            <div key={`${image.id}-${index}`} className="shrink-0 pr-4 sm:pr-5">
              <img
                src={image.thumb}
                alt=""
                loading="lazy"
                decoding="async"
                className={`h-44 w-[8.8rem] rounded-[20px] object-cover shadow-[0_14px_40px_rgba(24,38,60,0.14)] sm:h-56 sm:w-[11.2rem] ${
                  index % 2 === 1 ? "mt-5 sm:mt-7" : ""
                }`}
              />
            </div>
          ))}
        </motion.div>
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
