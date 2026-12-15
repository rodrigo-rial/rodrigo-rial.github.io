import { useEffect, useState } from 'react'
import Header from './components/layout/header.jsx'
import Footer from './components/layout/footer.jsx'
import About from './components/sections/about.jsx'
import Skills from './components/sections/skills.jsx'
import Projects from './components/sections/projects.jsx'
import Contact from './components/sections/contact.jsx'

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > window.innerHeight)

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    window.addEventListener('resize', updateVisibility)

    return () => {
      window.removeEventListener('scroll', updateVisibility)
      window.removeEventListener('resize', updateVisibility)
    }
  }, [])

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-6">
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Volver arriba"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        title="Volver arriba"
        className={`fixed right-6 bottom-6 z-50 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#145D84]/60 text-white shadow-xl backdrop-blur-xl transition-all duration-300 ease-out motion-reduce:transition-none hover:scale-105 hover:bg-[#0B5479]/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
          showBackToTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none">
          <path d="M5 17 12 5 19 17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </svg>
      </button>
    </>
  )
}