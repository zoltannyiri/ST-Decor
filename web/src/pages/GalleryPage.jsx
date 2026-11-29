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
    <div className="min-h-screen bg-linear-to-br from-[white] via-[#f3f8ff] to-[#dcebff]">
      <GalleryHero />
      <GalleryMaterials />
      <GalleryQuote />
      <GalleryShowcase />
    </div>
  )
}
