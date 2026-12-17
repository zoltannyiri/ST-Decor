import AboutSection from "../components/Home/AboutSection"
import HeroHeader from "../components/Home/HeroHeader"
import TestimonalsSection from "../components/Home/TestimonialsSection"
import FaqSection from "../components/Home/FaqSection"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-[#fdfaf5] via-[#f7f2ea] to-[#ebe0cf]">
      <HeroHeader />
      <AboutSection />
      <TestimonalsSection />
      <FaqSection />
    </div>
  )
}