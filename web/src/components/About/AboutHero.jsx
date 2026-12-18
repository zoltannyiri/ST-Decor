import { motion } from "motion/react"

export default function AboutHero() {
  return (
    <section
      id="home"
      className="relative isolate w-full overflow-hidden bg-linear-to-br from-[#fdfaf5] via-[#f7f2ea] to-[#ebe0cf]"
    >
      <div className="pointer-events-none absolute -left-32 top-32 h-96 w-96 rounded-full bg-[#eee8df]/60 blur-[100px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 pt-36 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:px-10 lg:pb-36 lg:pt-44">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="order-2 lg:order-1"
        >
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-9 bg-[#c39d4a]" />
            {/* <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6c82a8]">
              Rólam
            </span> */}
          </div>

          <h1 className="font-display text-[clamp(2.4rem,4.5vw,4rem)] leading-[1.08] tracking-[-0.035em] text-[#18263c]">
            Kedves látogató!
            <span className="block text-[#b39361]">Stipkovits Tímea vagyok, szobafestő / dekorfestő.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base font-medium leading-relaxed text-[#375074] sm:text-lg">
            Köszönöm, hogy felkerested az oldalamat!
          </p>

          <p className="mt-4 max-w-lg text-sm leading-[1.9] text-[#64748b] sm:text-base">
            Néhány éve kerültem először kapcsolatba a dekorfalak világával, ami azonnal
            magával ragadott. Azóta szenvedéllyé vált számomra, hogy a falak ne csak üres felületek legyenek, hanem egy otthon hangulatát, 
            stílusát és egyéniségét tükrözzék.

            
          </p>

          
          <p className="mt-4 max-w-lg text-sm leading-[1.9] text-[#64748b] sm:text-base">
            Munkám során ötvözöm a hagyományos festési technikákat a modern dekoranyagokkal, hogy különleges textúrákat, finom fényjátékokat és egyedi mintákat hozzak létre.
            Hiszem, hogy egy jól megtervezett dekorfal nemcsak szép, hanem érzést is ad: melegséget, eleganciát vagy épp lendületet visz a térbe.


          </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative order-1 mx-auto w-full max-w-md lg:order-2 lg:max-w-none"
        >
          <div className="absolute -bottom-5 -right-5 h-full w-full rounded-[28px] border border-[#c39d4a]/40" />
          <div className="relative overflow-hidden rounded-[28px] bg-[#e3d8c6] shadow-[0_22px_60px_rgba(24,38,60,0.15)]">
            <img
              src="/profil2.webp"
              alt="Stipkovits Tímea, az ST Design Decor alapítója"
              className="aspect-[4/5] h-full w-full object-cover object-[center_20%]"
            />
          </div>
        </motion.div>
      </div>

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
