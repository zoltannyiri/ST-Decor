import { useEffect } from "react"
import BlogHero from "../components/Blog/BlogHero"
import BlogList from "../components/Blog/BlogList"
import FaqSection from "../components/Home/FaqSection"
import ContactSection from "../components/Home/ContactSection"

export default function BlogPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-linear-to-br from-[#fdfaf5] via-[#f7f2ea] to-[#ebe0cf]">
      <BlogHero />
      <BlogList />
      {/* <FaqSection />
      <ContactSection showSocials /> */}
    </div>
  )
}
