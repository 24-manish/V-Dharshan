import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { D_PATH, V_PATH } from './Logo'
import { ease } from './Motion'
import { person, sections, services } from '../data'

export default function Footer() {
  return (
    <footer className="footer navy">
      <div className="wrap footer-grid">
        <p>CA Final Candidate delivering precision-driven audit, taxation, and financial advisory services.</p>
        <nav aria-label="Footer">
          {sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.name}</a>)}
        </nav>
        <nav aria-label="Services">
          {services.map((s) => <a key={s.title} href="#services">{s.title}</a>)}
        </nav>
        <a href="#home" className="to-top">Back to top <ArrowUp /></a>
      </div>

      {/* The mark rises over the page's bottom edge */}
      <motion.svg
        className="footer-mark"
        viewBox="150 139 650 330"
        aria-hidden="true"
        initial="hide"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.path d={D_PATH} fill="#fff" variants={{ hide: { y: 360 }, show: { y: 0 } }} transition={{ duration: 1.1, ease }} />
        <motion.path d={V_PATH} fill="var(--gold)" variants={{ hide: { y: 360 }, show: { y: 0 } }} transition={{ duration: 1.1, delay: 0.2, ease }} />
      </motion.svg>

      <div className="footer-end">
        <p>© {new Date().getFullYear()} {person.name}. All rights reserved.</p>
        <p>Built with passion for excellence in finance</p>
      </div>
    </footer>
  )
}
