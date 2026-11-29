import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "motion/react"

const SWIPE = 70

const arrowClass =
  "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/15 text-2xl text-white backdrop-blur-md transition-all duration-300 hover:border-[#c39d4a] hover:bg-[#c39d4a]/40 sm:h-14 sm:w-14"

export default function GalleryStage({ images, index, onPrev, onNext, onOpen }) {
  const [direction, setDirection] = useState(1)
  const image = images[index]
  const total = images.length

  // Szomszédos nagy képek előtöltése
  useEffect(() => {
    ;[(index + 1) % total, (index - 1 + total) % total].forEach((i) => {
      const img = new Image()
      img.src = images[i].src
    })
  }, [index, total, images])

  const go = (dir) => {
    setDirection(dir)
    if (dir > 0) onNext()
    else onPrev()
  }

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        // Csak akkor reagál, ha maga a kép-keret van fókuszban (a gombok és a lightbox ne duplázzák)
        if (e.target !== e.currentTarget) return
        if (e.key === "ArrowLeft") go(-1)
        if (e.key === "ArrowRight") go(1)
        if (e.key === "Enter") onOpen()
      }}
      className="relative mx-auto aspect-[4/5] max-h-[80vh] w-full overflow-hidden rounded-[28px] bg-[#18263c] shadow-[0_30px_80px_rgba(24,38,60,0.22)] outline-none focus-visible:ring-2 focus-visible:ring-[#c39d4a] sm:aspect-[16/10]"
    >
      {/* Elmosott háttér a kép színeiből */}
      <AnimatePresence initial={false}>
        <motion.img
          key={`bg-${image.id}`}
          src={image.thumb}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl"
        />
      </AnimatePresence>

      {/* Fő kép */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.img
          key={image.id}
          src={image.src}
          alt={image.alt}
          custom={direction}
          variants={{
            enter: (d) => ({ opacity: 0, x: d * 60 }),
            center: { opacity: 1, x: 0 },
            exit: (d) => ({ opacity: 0, x: d * -60 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.4, ease: "easeOut" }}
          drag="x"
          dragSnapToOrigin
          dragElastic={0.35}
          onDragEnd={(_, info) => {
            if (info.offset.x > SWIPE) go(-1)
            else if (info.offset.x < -SWIPE) go(1)
          }}
          onTap={onOpen}
          draggable={false}
          className="absolute inset-0 h-full w-full cursor-zoom-in select-none object-contain p-3 sm:p-6"
        />
      </AnimatePresence>

      <button type="button" onClick={() => go(-1)} aria-label="Előző kép" className={`${arrowClass} left-3 sm:left-6`}>
        ‹
      </button>
      <button type="button" onClick={() => go(1)} aria-label="Következő kép" className={`${arrowClass} right-3 sm:right-6`}>
        ›
      </button>

      {/* Alsó sáv */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between bg-linear-to-t from-[#0f1a2b]/70 to-transparent px-5 pb-4 pt-16 sm:px-8 sm:pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/85">
          <span className="text-lg tracking-normal text-white">{String(index + 1).padStart(2, "0")}</span>
          <span className="mx-2 text-white/40">/</span>
          {total}
        </p>

        <button
          type="button"
          onClick={onOpen}
          className="pointer-events-auto flex cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-md transition-all duration-300 hover:border-[#c39d4a] hover:bg-[#c39d4a]/40"
        >
          Teljes képernyő
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3" />
          </svg>
        </button>
      </div>
    </div>
  )
}
