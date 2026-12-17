import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "motion/react"
import { blogPosts, blogCategories } from "./blogPosts"

export default function BlogList() {
  const [activeCategory, setActiveCategory] = useState("Összes")
  const navigate = useNavigate()

  const filtered =
    activeCategory === "Összes"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory)

  const showFeatured = activeCategory === "Összes" && filtered.length > 0
  const featured = showFeatured ? filtered[0] : null
  const gridPosts = showFeatured ? filtered.slice(1) : filtered

  return (
    <section
      id="cikkek"
      className="relative scroll-mt-24 overflow-hidden bg-[#fdfaf5] px-6 pb-24 pt-10 lg:pb-32 lg:pt-14"
    >
      <div className="mx-auto max-w-7xl">
        {/* Kategória szűrő */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-wrap items-center justify-center gap-2.5 lg:mb-16"
        >
          {blogCategories.map((category) => {
            const isActive = category === activeCategory
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                  isActive
                    ? "bg-[#18263c] text-white shadow-[0_10px_25px_rgba(24,38,60,0.18)]"
                    : "border border-[#e9e0d1] bg-[#faf7f2] text-[#375074] hover:border-[#c39d4a] hover:text-[#b39361]"
                }`}
              >
                {category}
              </button>
            )
          })}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            {/* Kiemelt legfrissebb cikk */}
            {featured && (
              <article
                onClick={() => navigate(`/blog/${featured.slug}`)}
                className="group mb-12 grid cursor-pointer overflow-hidden rounded-[28px] border border-[#ebe3d5] bg-linear-to-br from-[#faf7f2] via-[#fdfaf5] to-[#f8f5ef] shadow-[0_18px_55px_rgba(24,38,60,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(24,38,60,0.13)] lg:mb-16 lg:grid-cols-[1.08fr_0.92fr]"
              >
                <div className="relative overflow-hidden bg-[#eee8df]">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="aspect-[3/2] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-[#18263c]/85 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur">
                    Legfrissebb · {featured.category}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#94a3b8]">
                      <span>{featured.date}</span>
                      <span className="h-1 w-1 rounded-full bg-[#c39d4a]" />
                      <span>{featured.readTime}</span>
                    </div>

                    <h2 className="mt-5 font-display text-3xl leading-[1.15] tracking-tight text-[#18263c] transition-colors duration-300 group-hover:text-[#b39361] sm:text-4xl">
                      {featured.title}
                    </h2>

                    <p className="mt-5 text-[15px] leading-[1.85] text-[#64748b] sm:text-base">
                      {featured.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-[#ebe3d5] pt-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#18263c] transition-colors duration-300 group-hover:text-[#b39361]">
                      Teljes cikk elolvasása
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e6dccb] text-lg text-[#18263c] transition-all duration-300 group-hover:translate-x-1 group-hover:border-[#c39d4a] group-hover:bg-[#18263c] group-hover:text-white">
                      →
                    </span>
                  </div>
                </div>
              </article>
            )}

            {/* Többi cikk rácsa */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {gridPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  onClick={() => navigate(`/blog/${post.slug}`)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-[24px] border border-[#ebe3d5] bg-white shadow-[0_12px_40px_rgba(24,38,60,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_55px_rgba(24,38,60,0.12)]"
                >
                  <div className="relative overflow-hidden bg-[#eee8df]">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[3/2] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/90 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#18263c] backdrop-blur">
                      {post.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <div className="flex items-center gap-2.5 text-[11px] font-medium text-[#94a3b8]">
                        <span>{post.date}</span>
                        <span className="h-1 w-1 rounded-full bg-[#c39d4a]" />
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="mt-3.5 font-display text-2xl leading-[1.22] text-[#18263c] transition-colors duration-300 group-hover:text-[#b39361]">
                        {post.title}
                      </h3>

                      <p className="mt-3.5 line-clamp-3 text-[14px] leading-[1.8] text-[#64748b]">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-3 border-t border-[#efe8dc] pt-5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#18263c] transition-colors duration-300 group-hover:text-[#b39361]">
                      <span>Elolvasom</span>
                      <span className="text-base transition-transform duration-300 group-hover:translate-x-1.5">
                        →
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
