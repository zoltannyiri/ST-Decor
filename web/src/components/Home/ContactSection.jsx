
import { motion } from "motion/react"

const contact = {
  email: "timea78.kovacs@gmail.com",
  phone: "+36301385202",
  displayPhone: "+36 30 138 5202",
}

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/STDesignDecor",
    path: "M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.026 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971h-1.513c-1.491 0-1.956.931-1.956 1.887v2.263h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/explore/locations/105789285850250/st-design-decor/",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@tmeastipkovits",
    path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  },
]

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Oroszl%C3%A1ny"

const mapEmbed =
  "https://maps.google.com/maps?q=Oroszl%C3%A1ny%2C%20Hungary&z=12&output=embed"

export default function ContactSection({ showSocials = false }) {
  return (
    <section
      id="kapcsolat"
      className="
        relative scroll-mt-20 overflow-hidden
        bg-linear-to-br
        from-[#f8f5ef] via-[#f3f6fa] to-[#e8eff7]
        px-5 py-24 sm:px-6 lg:py-32
      "
    >
      {/* Finom háttérfények */}
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#c39d4a]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#dcebff]/60 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Fejléc */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#b39361]">
            Kapcsolat
          </p>

          <h2 className="font-garamond text-4xl leading-tight text-[#18263c] sm:text-5xl lg:text-6xl">
            Alkossunk együtt valami
            <span className="block italic text-[#b39361]">
              különlegeset!
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#64748b]">
            Van egy elképzelésed? Beszéljük át, hogyan
            varázsolhatunk belőle egy igazán egyedi dekorfalat!
          </p>
        </motion.div>

        {/* Kapcsolati panel */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="
            grid overflow-hidden rounded-[28px]
            border border-white/60
            bg-white shadow-[0_25px_80px_rgba(24,38,60,0.12)]
            lg:grid-cols-[0.95fr_1.05fr]
          "
        >
          {/* BAL - Elérhetőségek */}
          <div
            className="
              flex min-h-[460px] flex-col justify-between
              bg-[#18263c] px-8 py-12 text-white
              sm:px-12 sm:py-14
              lg:min-h-[610px] lg:px-14
            "
          >
            {/* Felső szöveges rész */}
            <div>
              <p className="font-['Montserrat'] text-xs font-medium tracking-wide text-[#c39d4a]">
                Stipkovits Tímea / ST Design Decor
              </p>

              <h3
                className="
                  mt-10 max-w-md font-garamond
                  text-2xl leading-[1.06] tracking-tight
                  sm:text-2xl lg:text-[2.5rem]
                "
              >
                Lépj velem
                <span className="block">kapcsolatba!</span>
              </h3>
            </div>

            {/* Alsó kapcsolati rész */}
            <div className="mt-0">
              {/* Email */}
              <a
                href={`mailto:${contact.email}`}
                className="
                  group flex items-end justify-between gap-4
                  border-t border-white/20
                  py-5 transition-colors
                "
              >
                <div className="min-w-0">
                  <p className="mb-2 text-sm text-[#a8b6c8]">
                    E-mail
                  </p>

                  <p
                    className="
                      break-all text-base font-medium
                      text-white transition-colors
                      group-hover:text-[#c39d4a]
                      sm:text-lg
                    "
                  >
                    {contact.email}
                  </p>
                </div>

                <span
                  className="
                    shrink-0 text-2xl text-[#c39d4a]
                    transition-transform duration-300
                    group-hover:-translate-y-1
                    group-hover:translate-x-1
                  "
                >
                  ↗
                </span>
              </a>

              {/* Telefon */}
              <a
                href={`tel:${contact.phone}`}
                className="
                  group flex items-end justify-between gap-4
                  border-t border-b border-white/20
                  py-5
                "
              >
                <div>
                  <p className="mb-2 text-sm text-[#a8b6c8]">
                    Telefon
                  </p>

                  <p
                    className="
                      text-lg font-medium text-white
                      transition-colors
                      group-hover:text-[#c39d4a]
                    "
                  >
                    {contact.displayPhone}
                  </p>
                </div>

                <span
                  className="
                    shrink-0 text-2xl text-[#c39d4a]
                    transition-transform duration-300
                    group-hover:-translate-y-1
                    group-hover:translate-x-1
                  "
                >
                  ↗
                </span>
              </a>

              {/* Egyszerű CTA */}
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent(
                  "ST Decor – Ajánlatkérés"
                )}`}
                className="
                  group mt-9 inline-flex items-center gap-5
                  text-sm font-medium text-[#c39d4a]
                  transition-colors duration-300
                  hover:text-[#e1c27e]
                "
              >
                Ajánlatot szeretnék kérni

                <span
                  className="
                    text-xl transition-transform duration-300
                    group-hover:translate-x-2
                  "
                >
                  →
                </span>
              </a>

              {showSocials && (
                <div className="mt-8 flex items-center gap-3">
                  {socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="
                        flex h-11 w-11 items-center justify-center rounded-full
                        border border-white/20 text-white
                        transition-all duration-300
                        hover:-translate-y-1 hover:border-[#c39d4a] hover:text-[#c39d4a]
                      "
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-[18px] w-[18px]"
                        aria-hidden="true"
                      >
                        <path d={social.path} />
                      </svg>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>


          {/* JOBB - Google Maps */}
          <div className="flex min-h-[400px] flex-col bg-[#eef2f5] lg:min-h-[610px]">

            <div className="relative min-h-[340px] flex-1">
              <iframe
                title="Oroszlány környékének térképe"
                src={mapEmbed}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            {/* Térkép alsó sáv */}
            {/* <div className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-5 sm:px-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#b39361]">
                  Térkép
                </p>
                <p className="mt-1 font-garamond text-2xl text-[#18263c]">
                  Oroszlány környéke
                </p>
              </div>

              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center gap-2
                  text-[11px] font-semibold uppercase
                  tracking-[0.12em] text-[#18263c]
                  transition-colors hover:text-[#b39361]
                "
              >
                Térkép megnyitása
                <span className="text-lg">↗</span>
              </a>
            </div> */}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
