import Header from './components/layout/header.jsx'
import Footer from './components/layout/footer.jsx'
import About from './components/sections/about.jsx'
import Skills from './components/sections/skills.jsx'
import Projects from './components/sections/projects.jsx'
import Contact from './components/sections/contact.jsx'

export default function App() {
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
    </>
  )
}