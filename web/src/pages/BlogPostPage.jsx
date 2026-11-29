import { useEffect } from "react"
import { useParams, Navigate } from "react-router-dom"
import { blogPosts } from "../components/Blog/blogPosts"
import BlogArticleView from "../components/Blog/BlogArticleView"
import ContactSection from "../components/Home/ContactSection"

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!post) {
    return <Navigate to="/blog" replace />
  }

  return (
    <div className="min-h-screen bg-white">
      <BlogArticleView post={post} />
      <ContactSection showSocials />
    </div>
  )
}
