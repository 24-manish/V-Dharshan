import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'experience', 'skills', 'contact']
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <Helmet>
        <title>Dharshan V — CA Final Candidate | Audit, Taxation & Financial Advisory</title>
        <meta name="description" content="Dharshan V — CA Final Candidate offering professional Audit, Taxation & Financial Advisory Services in Bengaluru, India." />
        <meta name="theme-color" content="#0A0F1E" />
      </Helmet>

      <div className="min-h-screen overflow-x-hidden" style={{ background: '#0A0F1E' }}>

        {/* ── Global fixed background — stays put while content scrolls ── */}
        <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
          {/* Base grid pattern */}
          <div className="absolute inset-0 grid-pattern opacity-100" />

          {/* Gradient orbs */}
          <div
            className="absolute rounded-full"
            style={{
              width: 700, height: 700,
              top: '-150px', left: '-150px',
              background: 'rgba(99,102,241,0.14)',
              filter: 'blur(100px)',
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              width: 600, height: 600,
              top: '30%', right: '-100px',
              background: 'rgba(139,92,246,0.11)',
              filter: 'blur(100px)',
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              width: 500, height: 500,
              bottom: '10%', left: '20%',
              background: 'rgba(99,102,241,0.09)',
              filter: 'blur(120px)',
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              width: 400, height: 400,
              bottom: '-80px', right: '15%',
              background: 'rgba(245,158,11,0.06)',
              filter: 'blur(100px)',
            }}
          />
        </div>

        {/* ── All page content sits above the fixed background ── */}
        <div className="relative" style={{ zIndex: 1 }}>
          <Navbar activeSection={activeSection} />
          <main>
            <section id="home"><Hero /></section>
            <section id="about"><About /></section>
            <section id="services"><Services /></section>
            <section id="experience"><Experience /></section>
            <section id="skills"><Skills /></section>
            <section id="contact"><Contact /></section>
          </main>
          <Footer />
        </div>
      </div>
    </>
  )
}

export default App
