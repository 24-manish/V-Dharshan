import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Sparkles, TrendingUp, Shield } from 'lucide-react'

const badges = [
  { icon: TrendingUp, text: 'CA Final Candidate', color: 'rgba(99,102,241,0.15)', border: 'rgba(99,102,241,0.3)', textColor: '#A5B4FC' },
  { icon: Shield, text: 'Audit & Tax Expert', color: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', textColor: '#FCD34D' },
]

const stats = [
  { number: '2+', label: 'Years Experience' },
  { number: '100+', label: 'Clients Served' },
  { number: '3', label: 'Certifications' },
]

export default function Hero() {
  const handleNavClick = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Floating particle dots */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: i % 2 === 0 ? '#6366F1' : '#8B5CF6',
            top: `${15 + i * 13}%`,
            left: `${5 + i * 15}%`,
            opacity: 0.4,
          }}
          animate={{ y: [0, -30, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.7, ease: 'easeInOut' }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 container-custom text-center pt-32 pb-20">

        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="section-label">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Open for professional engagements</span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white mb-4 tracking-tight"
        >
          Dharshan <span className="text-gradient">V.</span>
        </motion.h1>

        {/* Role */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl font-medium text-slate-300 mb-4"
        >
          Chartered Accountant · Audit · Taxation · Financial Advisory
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Dedicated CA Finalist with hands-on expertise in statutory audits, GST compliance, and financial reporting — 
          delivering precision-driven solutions across diverse industries.
        </motion.p>

        {/* Skill badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {badges.map((badge, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
              style={{ background: badge.color, border: `1px solid ${badge.border}`, color: badge.textColor }}
            >
              <badge.icon className="w-4 h-4" />
              {badge.text}
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20"
        >
          <motion.a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="btn-primary text-base px-8 py-4"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Get in Touch
            <ArrowRight className="w-4 h-4" />
          </motion.a>
          <motion.a
            href="#services"
            onClick={(e) => handleNavClick(e, '#services')}
            className="btn-outline text-base px-8 py-4"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Explore Services
          </motion.a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex justify-center"
        >
          <div
            className="inline-flex divide-x"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '16px',
              divideColor: 'rgba(255,255,255,0.08)',
            }}
          >
            {stats.map((stat, i) => (
              <div key={i} className="px-8 py-5 text-center" style={{ borderRight: i < stats.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
                <div className="stat-number text-3xl">{stat.number}</div>
                <div className="text-xs text-slate-500 font-medium mt-1 tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.a
          href="#about"
          onClick={(e) => handleNavClick(e, '#about')}
          className="flex flex-col items-center gap-2 text-slate-500 hover:text-indigo-400 transition-colors"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </motion.a>
      </motion.div>
    </div>
  )
}
