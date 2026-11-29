import { useRef, useState } from "react"
import { motion } from "motion/react"
import { galleryImages } from "./galleryImages"
import GalleryStage from "./GalleryStage"
import GalleryThumbs, { PAGE_SIZE } from "./GalleryThumbs"
import Lightbox from "./Lightbox"

export default function GalleryShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [page, setPage] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const stageRef = useRef(null)

  const total = galleryImages.length

  const goTo = (index) => {
    const next = (index + total) % total
    setActiveIndex(next)
    setPage(Math.floor(next / PAGE_SIZE))
  }

  const selectFromGrid = (index) => {
    goTo(index)
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section
      id="kepek"
      className="relative overflow-hidden bg-linear-to-b from-[#eee8df] via-[#f3f6fa] to-[#e8eff7] px-6 pb-32 pt-6 lg:pb-44"
    >
      <div className="pointer-events-none absolute -right-40 top-40 h-[480px] w-[480px] rounded-full bg-[#dcebff]/50 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-40 h-[420px] w-[420px] rounded-full bg-[#c39d4a]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          ref={stageRef}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="scroll-mt-28"
        >
          <GalleryStage
            images={galleryImages}
            index={activeIndex}
            onPrev={() => goTo(activeIndex - 1)}
            onNext={() => goTo(activeIndex + 1)}
            onOpen={() => setLightboxOpen(true)}
          />
        </motion.div>

        <GalleryThumbs
          images={galleryImages}
          activeIndex={activeIndex}
          page={page}
          onPageChange={setPage}
          onSelect={selectFromGrid}
        />
      </div>

      <Lightbox
        images={galleryImages}
        index={lightboxOpen ? activeIndex : null}
        onClose={() => setLightboxOpen(false)}
        onChange={goTo}
      />

      {/* Alsó ív */}
      {/* <svg
        className="pointer-events-none absolute bottom-[-1px] left-0 z-10 h-10 w-full lg:h-24"
        viewBox="0 0 1920 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 110 Q960 -20 1920 110 L1920 160 L0 160 Z" fill="#f8f5ef" />
      </svg> */}
    </section>
  )
}
