import { motion } from 'framer-motion'
import { Briefcase, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-primary text-white">
      <div className="container-custom py-10 md:py-12 md:py-16 px-4 md:px-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-accent rounded-lg">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">Dharshan V</span>
            </div>
            <p className="text-gray-400 mb-6">
              CA Final Candidate | Audit, Taxation & Financial Advisory
            </p>
            <div className="flex gap-4">
              <a
href="https://www.linkedin.com/in/v-dharshan-282670268/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-lg hover:bg-accent transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:v.dharshan015@gmail.com"
                className="p-2 bg-white/10 rounded-lg hover:bg-accent transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="tel:+919876543210"
                className="p-2 bg-white/10 rounded-lg hover:bg-accent transition-colors"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-gray-400 hover:text-accent transition-colors"
                  >
                    {link.name}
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
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-gray-400 hover:text-accent transition-colors">
                  GST Filing
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-accent transition-colors">
                  Income Tax Filing
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-accent transition-colors">
                  Tax Advisory
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-accent transition-colors">
                  Accounting Advisory
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-accent" />
                <span>Bengaluru, India</span>
              </li>
              <li>
                <a href="mailto:v.dharshan015@gmail.com" className="flex items-center gap-3 text-gray-400 hover:text-accent transition-colors">
                  <Mail className="w-5 h-5 text-accent" />
                  <span>v.dharshan015@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="tel:+919876543210" className="flex items-center gap-3 text-gray-400 hover:text-accent transition-colors">
                  <Phone className="w-5 h-5 text-accent" />
                  <span>+91 98765 43210</span>
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-white/10 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} Dharshan V. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Built with passion for excellence in finance
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

