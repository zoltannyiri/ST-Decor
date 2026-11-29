import { motion, AnimatePresence } from "motion/react"

export const PAGE_SIZE = 12

function pageList(current, pages) {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i)

  const list = new Set([0, pages - 1, current, current - 1, current + 1])
  const sorted = [...list].filter((p) => p >= 0 && p < pages).sort((a, b) => a - b)

  const result = []
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) result.push("…")
    result.push(p)
  })
  return result
}

const pageButton =
  "flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-full px-3 text-[12px] font-semibold transition-all duration-300"

export default function GalleryThumbs({ images, activeIndex, page, onPageChange, onSelect }) {
  const pages = Math.ceil(images.length / PAGE_SIZE)
  const start = page * PAGE_SIZE
  const visible = images.slice(start, start + PAGE_SIZE)

  return (
    <div className="mt-14 lg:mt-20">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="mb-3 flex items-center gap-4">
            <span className="h-px w-10 bg-[#c39d4a]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#b39361]">
              Összes munka
            </span>
          </div>
          <p className="font-garamond text-3xl text-[#18263c] sm:text-4xl">
            Válassz egy <span className="italic text-[#b39361]">képet</span>
          </p>
        </div>

        <p className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6c82a8]">
          {start + 1}–{Math.min(start + PAGE_SIZE, images.length)} / {images.length}
        </p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6"
        >
          {visible.map((image, i) => {
            const globalIndex = start + i
            const isActive = globalIndex === activeIndex

            return (
              <button
                key={image.id}
                type="button"
                onClick={() => onSelect(globalIndex)}
                aria-label={`${image.id}. kép megnyitása`}
                aria-current={isActive}
                className={`group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-[16px] bg-[#dde6f0] transition-all duration-300 sm:rounded-[20px] ${
                  isActive
                    ? "ring-2 ring-[#c39d4a] ring-offset-2 ring-offset-[#f3f6fa]"
                    : "hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(24,38,60,0.18)]"
                }`}
              >
                <img
                  src={image.thumb}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover transition-all duration-500 group-hover:scale-105 ${
                    isActive ? "" : "opacity-90 group-hover:opacity-100"
                  }`}
                />
                <span className="absolute left-2 top-2 rounded-full bg-[#18263c]/75 px-2 py-0.5 text-[10px] font-semibold text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                  {String(image.id).padStart(2, "0")}
                </span>
              </button>
            )
          })}
        </motion.div>
      </AnimatePresence>

      {/* Lapozó */}
      <nav aria-label="Galéria oldalak" className="mt-10 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 0}
          aria-label="Előző oldal"
          className={`${pageButton} border border-[#dfe7f1] bg-white text-[#18263c] hover:border-[#c39d4a] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#dfe7f1]`}
        >
          ‹
        </button>

        {pageList(page, pages).map((p, i) =>
          p === "…" ? (
            <span key={`gap-${i}`} className="px-1 text-[#94a3b8]">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              aria-current={p === page ? "page" : undefined}
              className={`${pageButton} ${
                p === page
                  ? "bg-[#18263c] text-white shadow-[0_8px_22px_rgba(24,38,60,0.2)]"
                  : "border border-[#dfe7f1] bg-white text-[#18263c] hover:border-[#c39d4a]"
              }`}
            >
              {p + 1}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page === pages - 1}
          aria-label="Következő oldal"
          className={`${pageButton} border border-[#dfe7f1] bg-white text-[#18263c] hover:border-[#c39d4a] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#dfe7f1]`}
        >
          ›
        </button>
      </nav>
    </div>
  )
}
