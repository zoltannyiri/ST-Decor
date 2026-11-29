import { useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"

const SWIPE = 80

export default function Lightbox({ images, index, onClose, onChange }) {
  const isOpen = index !== null
  const total = images.length

  useEffect(() => {
    if (!isOpen) return

    const handleKey = (e) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") onChange((index - 1 + total) % total)
      if (e.key === "ArrowRight") onChange((index + 1) % total)
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKey)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKey)
    }
  }, [isOpen, index, total, onClose, onChange])

  // Szomszédos képek előtöltése
  useEffect(() => {
    if (!isOpen) return
    ;[(index + 1) % total, (index - 1 + total) % total].forEach((i) => {
      const img = new Image()
      img.src = images[i].src
    })
  }, [isOpen, index, total, images])

  const buttonClass =
    "flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-xl text-white backdrop-blur transition-all duration-300 hover:border-[#c39d4a] hover:bg-[#c39d4a]/30"

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0f1a2b]/95 px-4 pb-24 pt-20 backdrop-blur-md sm:px-24"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Nagyított kép"
        >
          <div className="absolute left-0 top-0 flex w-full items-center justify-between px-5 py-5 sm:px-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70">
              {index + 1} / {total}
            </p>

            <button type="button" onClick={onClose} aria-label="Bezárás" className={buttonClass}>
              ✕
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChange((index - 1 + total) % total)
            }}
            aria-label="Előző kép"
            className={`${buttonClass} absolute left-3 top-1/2 -translate-y-1/2 sm:left-8`}
          >
            ‹
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChange((index + 1) % total)
            }}
            aria-label="Következő kép"
            className={`${buttonClass} absolute right-3 top-1/2 -translate-y-1/2 sm:right-8`}
          >
            ›
          </button>

          <motion.img
            key={images[index].src}
            src={images[index].src}
            alt={images[index].alt}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            drag="x"
            dragSnapToOrigin
            dragElastic={0.4}
            onDragEnd={(_, info) => {
              if (info.offset.x > SWIPE) onChange((index - 1 + total) % total)
              else if (info.offset.x < -SWIPE) onChange((index + 1) % total)
            }}
            onClick={(e) => e.stopPropagation()}
            draggable={false}
            className="max-h-full max-w-full cursor-grab touch-pan-y select-none rounded-[16px] object-contain shadow-[0_30px_80px_rgba(0,0,0,0.5)] active:cursor-grabbing"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
