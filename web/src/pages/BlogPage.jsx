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
    <div className="min-h-screen bg-linear-to-br from-[white] via-[#f3f8ff] to-[#dcebff]">
      <BlogHero />
      <BlogList />
      {/* <FaqSection />
      <ContactSection showSocials /> */}
    </div>
  )
}
