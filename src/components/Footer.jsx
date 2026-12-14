import { motion } from 'framer-motion'
import { Linkedin, Mail, Phone, MapPin, ArrowUpRight, Heart } from 'lucide-react'

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
]

const services = ['GST Filing', 'Income Tax Filing', 'Tax Advisory', 'Accounting Advisory']

const socials = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/v-dharshan-282670268/', label: 'LinkedIn', accent: '#0EA5E9' },
  { icon: Mail, href: 'mailto:v.dharshan015@gmail.com', label: 'Email', accent: '#6366F1' },
  { icon: Phone, href: 'tel:+919876543210', label: 'Phone', accent: '#8B5CF6' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  const handleNavClick = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer
      className="relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(99,102,241,0.12)' }}
    >
      {/* No local background — global fixed layer shows through */}

      <div className="container-custom relative z-10 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-3 mb-4 group w-fit"
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm text-white"
                style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)' }}
              >
                DV
              </div>
              <div>
                <div className="text-base font-bold text-white">Dharshan V</div>
                <div className="text-[10px] font-medium text-indigo-400 tracking-widest uppercase">CA Final</div>
              </div>
            </a>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed">
              CA Final Candidate delivering precision-driven audit, taxation, and financial advisory services.
            </p>

            {/* Socials */}
            <div className="flex gap-3">
              {socials.map((s, i) => (
                <motion.a
                  key={i}
                  href={s.href}
                  target={s.href?.startsWith('http') ? '_blank' : undefined}
                  rel={s.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                  whileHover={{ borderColor: s.accent, backgroundColor: `${s.accent}18` }}
                >
                  <s.icon className="w-4 h-4 text-slate-400" style={{}} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-sm font-semibold text-white mb-5 uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-slate-500 hover:text-indigo-400 text-sm transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-sm font-semibold text-white mb-5 uppercase tracking-widest">Services</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    onClick={(e) => handleNavClick(e, '#services')}
                    className="text-slate-500 hover:text-indigo-400 text-sm transition-colors duration-200"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-sm font-semibold text-white mb-5 uppercase tracking-widest">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-slate-500 text-sm">
                <MapPin className="w-4 h-4 text-indigo-500 shrink-0" />
                Bengaluru, India
              </li>
              <li>
                <a
                  href="mailto:v.dharshan015@gmail.com"
                  className="flex items-center gap-3 text-slate-500 hover:text-indigo-400 text-sm transition-colors"
                >
                  <Mail className="w-4 h-4 text-indigo-500 shrink-0" />
                  v.dharshan015@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-slate-500 hover:text-indigo-400 text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-indigo-500 shrink-0" />
                  +91 98765 43210
                </a>
              </li>
            </ul>

            {/* Back to top */}
            <motion.a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="inline-flex items-center gap-2 mt-6 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
              whileHover={{ y: -2 }}
            >
              Back to top
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.a>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }} />

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-8"
        >
          <p className="text-slate-600 text-xs">
            © {year} Dharshan V. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs flex items-center gap-1.5">
            Built with passion for excellence in finance
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
