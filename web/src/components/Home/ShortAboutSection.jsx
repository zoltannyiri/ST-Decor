import { motion } from "motion/react"
import { useNavigate } from "react-router-dom"

export default function ShortAboutSection() {
  const navigate = useNavigate()

  return (
    <section
      id="rolam"
      className="relative scroll-mt-20 overflow-hidden bg-[#fdfaf5] px-6 py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-[440px] w-[440px] rounded-full bg-[#ebe0cf]/35 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        {/* Portré */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="pointer-events-none absolute -bottom-4 -left-4 h-full w-full rounded-[28px] border border-[#c39d4a]/40 sm:-bottom-5 sm:-left-5" />

          <div className="relative rounded-[28px] border border-white/80 bg-white/85 p-2.5 shadow-[0_22px_60px_rgba(24,38,60,0.12)] sm:p-3">
            <div className="overflow-hidden rounded-[20px] bg-[#e3d8c6]">
              <img
                src="/profil2.webp"
                alt="Stipkovits Tímea, az ST Design Decor alapítója"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] h-full w-full object-cover object-[center_20%]"
              />
            </div>
          </div>
        </motion.div>

        {/* Rövid bemutatkozás */}
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-[#c39d4a]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#b39361]">
              Az ST Decor világa
            </span>
          </div>

          <h2 className="font-display text-5xl leading-[1.1] tracking-tight text-[#18263c] sm:text-6xl">
            Sziasztok<span className="text-[#c39d4a]">!</span>
          </h2>

          <p className="mt-6 text-lg font-medium leading-[1.8] text-[#375074]">
            Megosztanék veletek néhány gondolatot a sokak által kedvelt dekorfalakról.
          </p>

          <p className="mt-4 text-[15px] leading-[1.9] text-[#64748b] sm:text-base">
            Az ilyen típusú falak nálunk is egyre népszerűbbek, aminek én személy szerint nagyon örülök! 
            Különleges atmoszférát teremtenek bármilyen térben a kézzel festett, egyedi mintázatukkal és a fal síkjából előbukkanó, 
            különlegesen fénylő részleteikkel.
          </p>

          <blockquote className="my-8 border-l-2 border-[#c39d4a] bg-[#f7f2ea] px-6 py-6 sm:px-8">
            <p className="font-display text-2xl italic leading-[1.35] text-[#18263c] sm:text-[28px]">
              Egyforma tapétája bárkinek lehet, de az adott térhez és személyhez megtervezett
              és kivitelezett EGYEDI dekorfalból CSAK EGY VAN!
            </p>
          </blockquote>

          <p className="mt-4 text-[15px] leading-[1.9] text-[#64748b] sm:text-base">
            Aki egyszer közelről megcsodálja, azt biztosan magával ragadja különleges világuk.
            Otthonunkat, környezetünket teljesen egyedivé, személyessé tehetjük egy-egy ilyen alkotással.
            Legyen szó kül- vagy beltérről, akár vizes helyiségről - konyhában csempe helyett is nagyon jól mutat.
            A mai modern trendekhez éppúgy igazítható, mint egy klasszikus, visszafogott stílushoz.
            Üzlethelyiségben kialakított dekorfal trendi szelfi-falként is működhet. A vevők és vendégek szívesen osztanak meg ilyen fotókat a közösségi médiában.
            Fotóstúdió háttereként is remekül használható, akár cserélhető falpanelként is.
            Mi kell ahhoz, hogy neked is legyen egy szuper dekorfalad?
            Elhatározás, nyitottság és néhány négyzetméter szabad falfelület.
            Ha mindez megvan, pár nap alatt, kosz és különösebb felfordulás nélkül megváltoztathatod otthonod, irodád vagy üzlethelyiséged hangulatát.
            Légy egyedi, tűnj ki a tömegből!
          </p>

          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[#ebe3d5] pt-7">
            <div>
              <p className="font-display text-3xl italic text-[#18263c]">Stipkovits Tímea</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#94a3b8]">
                ST Design Decor
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/rolam")}
              className="cursor-pointer group inline-flex items-center gap-3 rounded-full border border-[#18263c]/25 bg-white px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#18263c] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c39d4a] hover:text-[#b39361]"
            >
              Bővebben rólam
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </motion.article>
      </div>
    </section>
  )
}
