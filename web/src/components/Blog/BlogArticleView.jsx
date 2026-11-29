import { useNavigate } from "react-router-dom"
import { motion, useScroll, useSpring } from "motion/react"
import { blogPosts } from "./blogPosts"

export default function BlogArticleView({ post }) {
  const navigate = useNavigate()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 })

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <article className="relative">
      {/* Olvasási folyamatjelző */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 top-20 z-40 h-[2px] w-full origin-left bg-[#c39d4a]"
      />

      {/* Fejléc */}
      <header className="relative overflow-hidden bg-linear-to-br from-white via-[#f3f8ff] to-[#dcebff] pb-24 pt-32 lg:pb-36 lg:pt-40">
        <div className="pointer-events-none absolute -right-32 top-24 h-96 w-96 rounded-full bg-[#eee8df]/70 blur-[100px]" />

        <div className="relative z-10 mx-auto max-w-4xl px-6">
          <button
            type="button"
            onClick={() => navigate("/blog")}
            className="cursor-pointer group mb-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6c82a8] transition-colors duration-300 hover:text-[#c39d4a]"
          >
            <span className="text-lg transition-transform duration-300 group-hover:-translate-x-1">←</span>
            Vissza a bloghoz
          </button>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b39361]">
            <span>{post.category}</span>
            <span className="h-1 w-1 rounded-full bg-[#c39d4a]" />
            <span className="text-[#6c82a8]">{post.date}</span>
            <span className="h-1 w-1 rounded-full bg-[#c39d4a]" />
            <span className="text-[#6c82a8]">{post.readTime}</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-5 font-garamond text-[clamp(2.2rem,4.8vw,3.8rem)] leading-[1.08] tracking-[-0.03em] text-[#18263c]"
          >
            {post.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-10 overflow-hidden rounded-[28px] border border-white/80 bg-white/85 p-2.5 shadow-[0_24px_65px_rgba(24,38,60,0.13)] sm:p-3"
          >
            <img
              src={post.image}
              alt={post.title}
              className="aspect-[16/9] w-full rounded-[20px] object-cover"
            />
          </motion.div>
        </div>

        <svg
          className="pointer-events-none absolute bottom-[-1px] left-0 z-20 h-10 w-full lg:h-24"
          viewBox="0 0 1920 160"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 110 Q960 -20 1920 110 L1920 160 L0 160 Z" fill="#ffffff" />
        </svg>
      </header>

      {/* Cikk törzse */}
      <div className="bg-white px-6 pb-20 pt-10 lg:pb-28 lg:pt-14">
        <div className="mx-auto max-w-3xl">
          <p className="font-garamond text-2xl leading-[1.45] text-[#18263c] sm:text-[28px]">
            {post.lead}
          </p>

          <p className="mt-6 text-base leading-[1.9] text-[#64748b] sm:text-[17px]">
            {post.intro}
          </p>

          <div className="mt-12 space-y-12">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-garamond text-3xl leading-snug text-[#18263c] sm:text-4xl">
                  {section.heading}
                </h2>

                {section.paragraphs?.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 text-[15px] leading-[1.9] text-[#64748b] sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.list && (
                  <ul className="mt-5 space-y-3.5">
                    {section.list.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3.5 text-[15px] leading-[1.85] text-[#475569] sm:text-base"
                      >
                        <span className="mt-3 h-px w-5 shrink-0 bg-[#c39d4a]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.note && (
                  <p className="mt-6 border-l-2 border-[#c39d4a] bg-[#f8fbff] px-6 py-4 text-[15px] italic leading-[1.8] text-[#375074]">
                    {section.note}
                  </p>
                )}
              </section>
            ))}
          </div>

          {/* Kiemelt doboz */}
          {post.highlight && (
            <div className="my-12 rounded-[26px] border border-[#e8edf3] bg-linear-to-br from-[#f8fbff] to-[#eef5fd] p-8 sm:p-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b39361]">
                ST Design Decor
              </p>
              <h3 className="mt-2 font-garamond text-2xl text-[#18263c] sm:text-3xl">
                {post.highlight.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {post.highlight.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.8] text-[#475569]">
                    <span className="mt-3 h-px w-5 shrink-0 bg-[#c39d4a]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Zárás */}
          <div className="border-t border-[#e8edf3] pt-8">
            <h3 className="font-garamond text-2xl italic text-[#b39361] sm:text-3xl">
              Zárásként
            </h3>
            <p className="mt-4 text-base leading-[1.9] text-[#64748b]">{post.closing}</p>
          </div>

          {/* CTA sáv */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[24px] bg-[#18263c] p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c39d4a]">
                Ötleteljünk együtt
              </p>
              <p className="mt-2 font-garamond text-2xl sm:text-3xl">
                Kérj egyedi ajánlatot a falaidra!
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                document.getElementById("kapcsolat")?.scrollIntoView({ behavior: "smooth" })
              }
              className="cursor-pointer shrink-0 rounded-full bg-white px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#18263c] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f8f5ef]"
            >
              Kapcsolatfelvétel →
            </button>
          </div>
        </div>
      </div>

      {/* További cikkek */}
      <section className="relative overflow-hidden bg-linear-to-b from-[#f8f5ef] to-[#eee8df] px-6 pb-24 pt-24 lg:pb-28 lg:pt-36">
        <svg
          className="pointer-events-none absolute left-0 top-[-1px] z-10 h-10 w-full lg:h-24"
          viewBox="0 0 1920 160"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 0 H1920 V45 Q960 255 0 45 Z" fill="#ffffff" />
        </svg>

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-3 flex items-center gap-4">
                <span className="h-px w-10 bg-[#c39d4a]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b39361]">
                  Olvass tovább
                </span>
              </div>
              <h2 className="font-garamond text-4xl text-[#18263c]">
                További <span className="italic text-[#b39361]">cikkek</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate("/blog")}
              className="cursor-pointer text-[11px] font-semibold uppercase tracking-[0.16em] text-[#18263c] transition-colors hover:text-[#b39361]"
            >
              Összes bejegyzés →
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/blog/${item.slug}`)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-[22px] border border-[#e8edf3] bg-white shadow-[0_12px_35px_rgba(24,38,60,0.06)] transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(24,38,60,0.12)]"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b39361]">
                      {item.category}
                    </p>
                    <h3 className="mt-2 font-garamond text-xl leading-snug text-[#18263c] transition-colors group-hover:text-[#b39361]">
                      {item.title}
                    </h3>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#18263c]">
                    Elolvasom <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
