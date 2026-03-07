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
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 150 && rect.bottom >= 150) {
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
        <title>Dharshan V - CA Final Candidate | Audit, Taxation & Financial Advisory</title>
        <meta name="description" content="Dharshan V - CA Final Candidate offering Professional Audit, Taxation & Financial Advisory Services in Bengaluru, India" />
      </Helmet>
      
      <div className="min-h-screen bg-background overflow-x-hidden">
        <Navbar activeSection={activeSection} />
        <main className="overflow-x-hidden">
          <section id="home">
            <Hero />
          </section>
          <section id="about">
            <About />
          </section>
          <section id="services">
            <Services />
          </section>
          <section id="experience">
            <Experience />
          </section>
          <section id="skills">
            <Skills />
          </section>
          <section id="contact">
            <Contact />
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App

