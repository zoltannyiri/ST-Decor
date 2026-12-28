import HeroHeader from "../components/Home/HeroHeader"
import PathsSection from "../components/Home/PathsSection"
import TrustBarSection from "../components/Home/TrustBarSection"
import SelectedWorksSection from "../components/Home/SelectedWorksSection"
import UpcomingDatesSection from "../components/Home/UpcomingDatesSection"
import TestimonialsSection from "../components/Home/TestimonialsSection"
import ShortAboutSection from "../components/Home/ShortAboutSection"
import FaqSection from "../components/Home/FaqSection"
import ContactSection from "../components/Home/ContactSection"
import PriceSection from "../components/Home/PricingSection"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-[#fdfaf5] via-[#f7f2ea] to-[#ebe0cf] pb-20 lg:pb-0">
      <HeroHeader />
      <PathsSection />
      <TrustBarSection />
      <SelectedWorksSection />
      <UpcomingDatesSection />
      <PriceSection />
      <TestimonialsSection />
      <ShortAboutSection />
      <FaqSection />
      <ContactSection showSocials />
    </div>
  )
}
