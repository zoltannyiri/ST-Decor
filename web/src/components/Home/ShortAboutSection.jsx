import { motion } from "motion/react"
import { useNavigate } from "react-router-dom"

const highlights = [
  "Legyen szó kül- vagy beltérről, akár vizes helyiségről - konyhában csempe helyett is nagyon jól mutat.",
  "A mai modern trendekhez éppúgy igazítható, mint egy klasszikus, visszafogott stílushoz.",
  "Üzlethelyiségben kialakított dekorfal trendi szelfi-falként is működhet. A vevők és vendégek szívesen osztanak meg ilyen fotókat a közösségi médiában.",
  "Fotóstúdió háttereként is remekül használható, akár cserélhető falpanelként is.",
]

export default function ShortAboutSection() {
  const navigate = useNavigate()

  return (
    <section
      id="rolam"
      className="relative scroll-mt-20 overflow-hidden bg-[#fdfaf5] px-6 py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-[440px] w-[440px] rounded-full bg-[#ebe0cf]/40 blur-[120px]" />
      <div className="pointer-events-none absolute -left-32 bottom-24 h-[380px] w-[380px] rounded-full bg-[#c39d4a]/10 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* 1. FELSŐ KÉTHASÁBOS RÉSZ: PORTRÉ + BEVEZETŐ + IDÉZET */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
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

          {/* Bevezető és kiemelt gondolat */}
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
              Az ilyen típusú falak nálunk is egyre népszerűbbek, aminek én személy szerint nagyon örülök!{" "}
              Különleges atmoszférát teremtenek bármilyen térben a kézzel festett, egyedi mintázatukkal és a fal síkjából előbukkanó,{" "}
              különlegesen fénylő részleteikkel.
            </p>

            <blockquote className="relative my-8 overflow-hidden rounded-r-2xl border-l-2 border-[#c39d4a] bg-linear-to-r from-[#f7f2ea] to-[#fdfaf5] px-6 py-6 shadow-[0_8px_28px_rgba(24,38,60,0.04)] sm:px-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-1 font-display text-7xl leading-none text-[#c39d4a]/15"
              >
                “
              </span>
              <p className="relative font-display text-2xl italic leading-[1.35] text-[#18263c] sm:text-[27px]">
                Egyforma tapétája bárkinek lehet, de az adott térhez és személyhez megtervezett
                és kivitelezett EGYEDI dekorfalból CSAK EGY VAN!
              </p>
            </blockquote>

            <div className="space-y-2.5 text-[15px] leading-[1.85] text-[#475569] sm:text-base">
              <p>Aki egyszer közelről megcsodálja, azt biztosan magával ragadja különleges világuk.</p>
              <p>Otthonunkat, környezetünket teljesen egyedivé, személyessé tehetjük egy-egy ilyen alkotással.</p>
            </div>
          </motion.article>
        </div>

        {/* 2. FELHASZNÁLÁSI LEHETŐSÉGEK KÁRTYÁKBAN */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {highlights.map((text, index) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
              className="group flex flex-col rounded-[22px] border border-[#ebe3d5] bg-white p-6 shadow-[0_10px_32px_rgba(24,38,60,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#c39d4a]/45 hover:shadow-[0_18px_45px_rgba(24,38,60,0.1)]"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="font-display text-2xl italic text-[#c39d4a]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="h-px flex-1 bg-[#efe8dc] transition-colors duration-300 group-hover:bg-[#c39d4a]/40" />
              </div>

              <p className="text-[14.5px] leading-[1.85] text-[#475569]">
                {text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 3. KIEMELT KÉRDÉS ÉS VÁLASZ NAVI KÁRTYA */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mt-10 overflow-hidden rounded-[28px] bg-[#18263c] p-8 text-white shadow-[0_20px_55px_rgba(24,38,60,0.18)] sm:p-10 lg:p-12"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#c39d4a]/15 blur-[90px]" />

          <div className="relative grid grid-cols-1 items-center gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
            <h3 className="font-display text-3xl leading-[1.2] text-white sm:text-[34px]">
              Mi kell ahhoz, hogy neked is legyen egy szuper dekorfalad?
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <p className="font-display text-xl font-bold leading-snug text-[#e3c883] sm:text-2xl">
                  Elhatározás, nyitottság és néhány négyzetméter szabad falfelület.
                </p>
              </div>

              <p className="text-[15px] leading-[1.85] text-white/75 sm:text-base">
                Ha mindez megvan, pár nap alatt, kosz és különösebb felfordulás nélkül megváltoztathatod otthonod, irodád vagy üzlethelyiséged hangulatát.
              </p>
            </div>
          </div>
        </motion.div>

        {/* 4. ZÁRÓ GONDOLAT, ALÁÍRÁS ÉS GOMB */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mt-10 flex flex-col items-start justify-between gap-8 border-t border-[#ebe3d5] pt-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-display text-3xl italic leading-snug text-[#b39361] sm:text-4xl">
              Légy egyedi, tűnj ki a tömegből!
            </p>

            <div className="mt-5 flex items-baseline gap-4">
              <p className="font-display text-2xl italic text-[#18263c] sm:text-3xl">
                Stipkovits Tímea
              </p>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#94a3b8]">
                ST Design Decor
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/rolam")}
            className="cursor-pointer group inline-flex shrink-0 items-center gap-3 rounded-full border border-[#18263c]/25 bg-white px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#18263c] shadow-[0_8px_24px_rgba(24,38,60,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c39d4a] hover:text-[#b39361]"
          >
            Bővebben rólam
            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
