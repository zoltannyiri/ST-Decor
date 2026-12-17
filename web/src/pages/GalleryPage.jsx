import { useEffect } from "react"
import GalleryHero from "../components/Gallery/GalleryHero"
import GalleryMaterials from "../components/Gallery/GalleryMaterials"
import GalleryQuote from "../components/Gallery/GalleryQuote"
import GalleryShowcase from "../components/Gallery/GalleryShowcase"

export default function GalleryPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-linear-to-br from-[#fdfaf5] via-[#f7f2ea] to-[#ebe0cf]">
      <GalleryHero />
      <GalleryMaterials />
      <GalleryQuote />
      <GalleryShowcase />
    </div>
  )
}
