import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { sections } from './data'

export default function App() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    // A section is active while it crosses a line 40% down the screen.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -60% 0px' }
    )
    sections.forEach((s) => io.observe(document.getElementById(s.id)))
    return () => io.disconnect()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <Helmet>
        <title>Dharshan V — CA Final Candidate | Audit, Taxation & Financial Advisory</title>
        <meta name="description" content="Dharshan V — CA Final Candidate offering professional Audit, Taxation & Financial Advisory Services in Bengaluru, India." />
        <meta name="theme-color" content="#0d1b31" />
      </Helmet>
      <Navbar active={active} />
      <main>
        <Hero />
        <About />
        <Services />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
