import { motion } from 'framer-motion'
import { Calculator, FileText, TrendingUp, BookOpen, ArrowUpRight } from 'lucide-react'

const services = [
  {
    icon: Calculator,
    title: 'GST Filing',
    description: 'End-to-end GST return preparation and filing including GSTR-1, GSTR-3B, reconciliation, and compliance advisory.',
    features: ['GSTR-1 & GSTR-3B', 'GST Reconciliation', 'Compliance Support', 'Tax Advisory'],
    accent: '#6366F1',
    gradient: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(99,102,241,0.05))',
    border: 'rgba(99,102,241,0.25)',
    tag: 'Most Popular',
    tagColor: 'rgba(99,102,241,0.2)',
    tagText: '#A5B4FC',
  },
  {
    icon: FileText,
    title: 'Income Tax Filing',
    description: 'Comprehensive ITR filing for individuals, firms, trusts, societies, and companies with tax optimization strategies.',
    features: ['Individual ITR', 'Corporate Returns', 'Tax Optimization', 'Compliance'],
    accent: '#8B5CF6',
    gradient: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(139,92,246,0.05))',
    border: 'rgba(139,92,246,0.25)',
  },
  {
    icon: TrendingUp,
    title: 'Tax Advisory',
    description: 'Strategic guidance on tax planning, regulatory compliance, documentation, and efficiency-maximizing structures.',
    features: ['Tax Planning', 'Regulatory Compliance', 'Documentation', 'Strategy'],
    accent: '#F59E0B',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(245,158,11,0.05))',
    border: 'rgba(245,158,11,0.25)',
  },
  {
    icon: BookOpen,
    title: 'Accounting Advisory',
    description: 'Support in maintaining books, reconciliations, financial reporting, and accounting processes using Tally and Excel.',
    features: ['Books Maintenance', 'Financial Reporting', 'Reconciliation', 'Tally & Excel'],
    accent: '#00D4FF',
    gradient: 'linear-gradient(135deg, rgba(0,212,255,0.12), rgba(0,212,255,0.04))',
    border: 'rgba(0,212,255,0.2)',
  },
]

export default function Services() {
  return (
    <div className="section-padding relative overflow-hidden">
      {/* No local background — global fixed layer shows through */}

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-4">
            <span className="section-label">What I do</span>
          </div>
          <h2 className="section-title mb-4">Professional Services</h2>
          <p className="section-subtitle mx-auto">
            Comprehensive financial and accounting solutions tailored to your business needs
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl p-px overflow-hidden transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, ${service.border}, rgba(255,255,255,0.05) 50%, ${service.border})`,
              }}
            >
              {/* Hover glow overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ background: service.gradient }}
              />

              <div
                className="relative rounded-2xl p-6 sm:p-8 h-full flex flex-col"
                style={{ background: 'rgba(10,15,30,0.7)', backdropFilter: 'blur(12px)' }}
              >
                {/* Tag */}
                {service.tag && (
                  <div
                    className="absolute top-5 right-5 px-2.5 py-1 rounded-full text-xs font-semibold"
                    style={{ background: service.tagColor, color: service.tagText }}
                  >
                    {service.tag}
                  </div>
                )}

                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${service.accent}20`, border: `1px solid ${service.accent}40` }}
                >
                  <service.icon className="w-6 h-6" style={{ color: service.accent }} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5 flex-grow">{service.description}</p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((f, fi) => (
                    <span
                      key={fi}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{ background: `${service.accent}12`, color: service.accent, border: `1px solid ${service.accent}25` }}
                    >
                      {f}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3"
                  style={{ color: service.accent }}
                >
                  Learn More
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-14 text-center"
        >
          <p className="text-slate-500 text-sm mb-5">Need a custom solution for your business?</p>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="btn-primary inline-flex"
          >
            Discuss Your Needs
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </div>
  )
}
