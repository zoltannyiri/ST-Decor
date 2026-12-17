import { motion } from "motion/react"

const trustItems = [
  {
    icon: "★",
    label: "Google-értékelés",
    value: "5,0",
    accent: "★★★★★",
    detail: "Hitelesített ügyfél-visszajelzések alapján",
  },
  {
    icon: "✓",
    label: "Képesítés",
    value: "Minősített dekorfestő",
    accent: null,
    // detail: "Prémium olasz anyagrendszerek és mesterképzések",
  },
  {
    icon: "№",
    label: "Felnőttképzési nyilv. szám",
    value: "B/202X/XXXXXX",
    accent: null,
    detail: "Bejegyzett felnőttképző intézmény",
  },
]

export default function TrustBarSection() {
  return (
    <section
      aria-label="Bizalmi adatok"
      className="relative bg-[#fdfaf5] px-6 pb-20 pt-2 lg:pb-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-[#e6dccb] bg-linear-to-r from-[#f7f2ea] via-[#fdfaf5] to-[#f7f2ea] shadow-[0_14px_45px_rgba(24,38,60,0.06)]"
      >
        <div className="grid grid-cols-1 divide-y divide-[#e6dccb] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {trustItems.map((item) => (
            <div key={item.label} className="flex items-center gap-5 px-7 py-7 sm:px-9">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#18263c] text-xl font-semibold text-[#e3c883] shadow-sm">
                {item.icon}
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#b39361]">
                  {item.label}
                </p>

                <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                  <p className="font-display text-2xl font-semibold leading-tight text-[#18263c]">
                    {item.value}
                  </p>
                  {item.accent && (
                    <span className="text-sm tracking-widest text-[#c39d4a]" aria-hidden="true">
                      {item.accent}
                    </span>
                  )}
                </div>

                <p className="mt-1 text-xs leading-relaxed text-[#64748b]">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
