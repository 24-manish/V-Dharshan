import { motion } from 'framer-motion'
import { User, Award, TrendingUp, Shield, MapPin, GraduationCap } from 'lucide-react'

const highlights = [
  {
    icon: GraduationCap,
    title: 'CA Final Candidate',
    description: 'Pursuing Chartered Accountancy with a strong academic foundation and practical exposure.',
    accent: '#6366F1',
  },
  {
    icon: TrendingUp,
    title: 'Financial Expertise',
    description: 'Proficient in financial analysis, statutory audits, and comprehensive tax compliance.',
    accent: '#8B5CF6',
  },
  {
    icon: Shield,
    title: 'Regulatory Compliance',
    description: 'In-depth knowledge of Indian tax laws, GST, TDS, and statutory requirements.',
    accent: '#F59E0B',
  },
  {
    icon: User,
    title: 'Client-Focused',
    description: 'Dedicated to understanding and meeting unique client needs across diverse industries.',
    accent: '#00D4FF',
  },
]

const stats = [
  { number: '2+', label: 'Years', sub: 'of experience' },
  { number: '100+', label: 'Clients', sub: 'served' },
  { number: '3', label: 'Domains', sub: 'mastered' },
]

export default function About() {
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
            <span className="section-label">Who I am</span>
          </div>
          <h2 className="section-title mb-4">About Me</h2>
          <p className="section-subtitle mx-auto">
            Aspiring Chartered Accountant focused on driving financial precision and strategic growth.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">

          {/* Left — story */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3 space-y-6"
          >
            {/* Profile card */}
            <div
              className="glass-card p-6 sm:p-8"
              style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(10,15,30,0.5) 100%)' }}
            >
              <div className="flex items-center gap-4 mb-6">
                {/* Avatar placeholder */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white shrink-0"
                  style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)' }}
                >
                  DV
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Dharshan V</h3>
                  <div className="flex items-center gap-1.5 text-sm text-slate-400 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Bengaluru, India</span>
                  </div>
                </div>
                <div className="ml-auto">
                  <div
                    className="px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', color: '#86EFAC' }}
                  >
                    ● Available
                  </div>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed text-sm sm:text-base mb-4">
                I'm a CA Final candidate based in Bengaluru, driven by a deep interest in accounting, auditing, and taxation. 
                During my articleship at a mid-sized firm, I worked closely with diverse clients and industries, 
                building a strong practical understanding of India's financial and regulatory landscape.
              </p>
              <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
                I've developed hands-on experience in statutory audits, tax audits, GST and TDS compliance, 
                and the preparation of financial statements — spanning individuals, firms, and companies across various sectors.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="glass-card p-5 text-center"
                >
                  <div className="stat-number text-3xl">{stat.number}</div>
                  <div className="text-white font-semibold text-sm mt-1">{stat.label}</div>
                  <div className="text-slate-500 text-xs">{stat.sub}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — highlights */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-2 space-y-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-card-hover p-5 group cursor-default"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${item.accent}20`, border: `1px solid ${item.accent}40` }}
                  >
                    <item.icon className="w-5 h-5" style={{ color: item.accent }} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm mb-1">{item.title}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Education card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="glass-card p-5"
              style={{ background: 'rgba(99,102,241,0.06)', borderColor: 'rgba(99,102,241,0.2)', backdropFilter: 'blur(8px)' }}
            >
              <div className="flex items-center gap-2 mb-3">
                <Award className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">Education</span>
              </div>
              <div className="text-white font-semibold text-sm">Institute of Chartered Accountants of India</div>
              <div className="text-slate-400 text-xs mt-1">CA Final — Ongoing</div>
              <div className="mt-3 w-full h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <div
                  className="h-full rounded-full"
                  style={{ width: '75%', background: 'linear-gradient(90deg, #6366F1, #8B5CF6)' }}
                />
              </div>
              <div className="text-xs text-slate-500 mt-1.5">In progress · 75% complete</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
