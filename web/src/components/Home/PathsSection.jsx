import { motion } from "motion/react"
import { useNavigate } from "react-router-dom"

const paths = [
  {
    number: "01",
    badge: "Kivitelezés",
    title: "Dekorfal",
    description:
      "Egyedi, kézzel festett dekorfalak otthonodba, irodádba vagy üzlethelyiségedbe — prémium olasz anyagokkal, bontás nélkül akár vizes helyiségbe is.",
    cta: "Munkáim és ajánlatkérés",
    image: "/home1.jpg",
    alt: "Egyedi kézzel festett dekorfal",
    targetId: "valogatott-munkak",
    featured: false,
  },
  {
    number: "02",
    badge: "Élményalkotás",
    title: "Workshop",
    description:
      "Alkoss saját faldekorációt szakmai vezetéssel, kis létszámú, inspiráló hangulatban — akkor is, ha még sosem tartottál ecsetet a kezedben.",
    cta: "Következő időpontok",
    image: "/profil3.webp",
    imagePosition: "object-[center_18%]",
    alt: "Falfestés workshop élmény",
    targetId: "idopontok",
    featured: false,
  },
  {
    number: "03",
    badge: "Tanúsított képzés",
    title: "Felnőttképzés",
    description:
      "Hivatalos, nyilvántartott felnőttképzési program szakembereknek és pályakezdőknek — gyakorlatorientált technikák, anyagismeret és biztos alapok.",
    cta: "Képzési időpontok",
    image: "/galeria/thumbs/galeria02.webp",
    alt: "Dekoratív falfestés felnőttképzés",
    targetId: "idopontok",
    featured: false,
  },
]

export default function PathsSection() {
  const navigate = useNavigate()

  const handleAction = (item) => {
    if (item.route) {
      navigate(item.route)
      return
    }
    document.getElementById(item.targetId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    })
  }

  return (
    <section
      id="szolgaltatasok"
      className="relative scroll-mt-20 overflow-hidden bg-[#fdfaf5] px-6 pb-14 pt-16 lg:pb-20 lg:pt-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center lg:mb-16"
        >
          <div className="mb-4 flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#c39d4a]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#b39361]">
              Válaszd ki az irányt
            </span>
            <span className="h-px w-10 bg-[#c39d4a]" />
          </div>

          <h2 className="font-display text-4xl leading-[1.12] tracking-tight text-[#18263c] sm:text-5xl">
            Miben segíthetek <span className="italic text-[#b39361]">neked?</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          {paths.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: index * 0.1, ease: "easeOut" }}
              onClick={() => handleAction(item)}
              className={`group flex cursor-pointer flex-col overflow-hidden rounded-[26px] border transition-all duration-500 hover:-translate-y-1.5 ${
                item.featured
                  ? "border-[#c39d4a]/40 bg-[#18263c] text-white shadow-[0_20px_55px_rgba(24,38,60,0.2)] hover:shadow-[0_28px_70px_rgba(24,38,60,0.28)]"
                  : "border-[#ebe3d5] bg-white text-[#18263c] shadow-[0_14px_40px_rgba(24,38,60,0.06)] hover:shadow-[0_22px_55px_rgba(24,38,60,0.12)]"
              }`}
            >
              <div className="relative h-56 overflow-hidden bg-[#e3d8c6]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    item.imagePosition ?? "object-center"
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#18263c]/55 via-transparent to-transparent" />

                <span
                  className={`absolute left-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-semibold shadow-md ${
                    item.featured
                      ? "bg-[#c39d4a] text-[#18263c]"
                      : "bg-[#18263c] text-[#e3c883]"
                  }`}
                >
                  {item.number}
                </span>

                <span
                  className={`absolute bottom-4 right-4 rounded-full px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur-md ${
                    item.featured
                      ? "bg-[#18263c]/80 text-[#e3c883]"
                      : "bg-white/90 text-[#18263c]"
                  }`}
                >
                  {item.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                <div>
                  <h3
                    className={`font-display text-3xl leading-snug ${
                      item.featured ? "text-white" : "text-[#18263c]"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`mt-3.5 text-[15px] leading-[1.85] ${
                      item.featured ? "text-white/75" : "text-[#64748b]"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div
                  className={`mt-7 flex items-center justify-between border-t pt-5 text-[11px] font-semibold uppercase tracking-[0.15em] ${
                    item.featured
                      ? "border-white/15 text-[#e3c883]"
                      : "border-[#efe8dc] text-[#18263c] group-hover:text-[#b39361]"
                  }`}
                >
                  <span>{item.cta}</span>
                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
