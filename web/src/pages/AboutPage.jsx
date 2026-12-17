import { useEffect } from "react"
import AboutHero from "../components/About/AboutHero"
import AboutMission from "../components/About/AboutMission"
import AboutFavorites from "../components/About/AboutFavorites"
import AboutInspiration from "../components/About/AboutInspiration"
import FaqSection from "../components/Home/FaqSection"
import ContactSection from "../components/Home/ContactSection"

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-linear-to-br from-[#fdfaf5] via-[#f7f2ea] to-[#ebe0cf]">
      <AboutHero />
      <AboutMission />
      <AboutFavorites />
      <AboutInspiration />
      <FaqSection />
      <ContactSection showSocials />
    </div>
  )
}
