import { motion } from "motion/react"
import { useNavigate } from "react-router-dom"

const works = [
  {
    src: "/home1.jpg",
    title: "Egyedi textúrált dekorfal",
    // category: "Nappali",
  },
  {
    src: "/galeria/thumbs/galeria02.webp",
    title: "Geometrikus fém- és betonhatás",
    // category: "Modern tér",
  },
  {
    src: "/home2.jpg",
    title: "Részletgazdag kézi festés",
    // category: "Belső tér",
  },
  {
    src: "/galeria/thumbs/galeria01.webp",
    title: "Fénylő ásványi struktúra",
    // category: "Különleges felület",
  },
  {
    src: "/home3.jpg",
    title: "Finom fali domborzat",
    // category: "Elegáns enteriőr",
  },
  {
    src: "/galeria/thumbs/galeria03.webp",
    title: "Természetes kőhatású vakolat",
    // category: "Travertin stílus",
  },
]

export default function SelectedWorksSection() {
  const navigate = useNavigate()

  return (
    <section
      id="valogatott-munkak"
      className="relative scroll-mt-20 overflow-hidden bg-linear-to-b from-[#f8f5ef] to-[#eee8df] px-6 pb-24 pt-28 lg:pb-32 lg:pt-40"
    >
      {/* Felső ív */}
      <svg
        className="pointer-events-none absolute left-0 top-[-1px] z-10 h-10 w-full lg:h-24"
        viewBox="0 0 1920 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 0 H1920 V45 Q960 255 0 45 Z" fill="#fdfaf5" />
      </svg>

      <div className="pointer-events-none absolute -right-40 top-24 h-[460px] w-[460px] rounded-full bg-[#c39d4a]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Fejléc */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end lg:mb-16"
        >
          <div>

            <h2 className="font-display text-4xl leading-[1.12] tracking-tight text-[#18263c] sm:text-5xl">
              Válogatott munkáim
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigate("/galeria")}
            className="cursor-pointer group inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#18263c] transition-colors duration-300 hover:text-[#b39361]"
          >
            Teljes galéria (85 kép)
            <span className="text-xl transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </button>
        </motion.div>

        {/* Rács */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work, index) => (
            <motion.figure
              key={work.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.06, ease: "easeOut" }}
              onClick={() => navigate("/galeria")}
              className="group cursor-pointer overflow-hidden rounded-[22px] border border-white/80 bg-white p-2.5 shadow-[0_12px_40px_rgba(24,38,60,0.07)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_55px_rgba(24,38,60,0.14)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[15px] bg-[#e3d8c6]">
                <img
                  src={work.src}
                  alt={work.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#18263c]/70 via-[#18263c]/10 to-transparent" />

                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e3c883]">
                    {work.category}
                  </span>
                  <p className="mt-1 font-display text-xl leading-snug">
                    {work.title}
                  </p>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>

        {/* Mobil / központi gomb */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => navigate("/galeria")}
            className="cursor-pointer group inline-flex items-center gap-4 rounded-full bg-[#18263c] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_12px_32px_rgba(24,38,60,0.16)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#375074]"
          >
            Galéria megtekintése
            <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
