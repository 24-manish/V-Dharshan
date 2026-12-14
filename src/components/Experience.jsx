import { motion } from 'framer-motion'
import { Briefcase, MapPin, Calendar, ExternalLink } from 'lucide-react'

const experiences = [
  {
    type: 'Industrial Training',
    role: 'CA Industrial Trainee',
    company: 'Philips Global Services',
    location: 'Chennai',
    duration: 'Feb 2026 – Present',
    current: true,
    responsibilities: [
      'Record to Report (RTR) operations',
      'Health Services accounts – Europe division',
      'BSAR reconciliations',
      'Month-end closing activities',
      'Audit assistance',
      'Coordination with global finance teams',
    ],
    accent: '#6366F1',
    tagBg: 'rgba(99,102,241,0.15)',
    tagBorder: 'rgba(99,102,241,0.3)',
    tagColor: '#A5B4FC',
  },
  {
    type: 'Articleship',
    role: 'Articleship Trainee',
    company: 'P Srinivasan and Co',
    location: 'Bengaluru',
    duration: 'Sep 2024 – Jan 2026',
    current: false,
    responsibilities: [
      'Statutory & tax audits',
      'Internal audits',
      'GST filing & TDS compliance',
      'ROC filings',
      'Income tax returns',
      'Financial statement preparation',
      'Client coordination',
    ],
    accent: '#8B5CF6',
    tagBg: 'rgba(139,92,246,0.15)',
    tagBorder: 'rgba(139,92,246,0.3)',
    tagColor: '#C4B5FD',
  },
  {
    type: 'Internship',
    role: 'Finance Intern',
    company: 'Ananth and Shravan Associates',
    location: 'Bengaluru',
    duration: 'May 2023 – July 2023',
    current: false,
    responsibilities: [
      'Audit procedures',
      'Accounting entries',
      'Payroll processing',
      'Financial reconciliation',
      'GST and income tax support',
    ],
    accent: '#F59E0B',
    tagBg: 'rgba(245,158,11,0.15)',
    tagBorder: 'rgba(245,158,11,0.3)',
    tagColor: '#FCD34D',
  },
]

export default function Experience() {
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
            <span className="section-label">My Journey</span>
          </div>
          <h2 className="section-title mb-4">Professional Experience</h2>
          <p className="section-subtitle mx-auto">
            Building expertise through practical exposure across chartered accountancy domains
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px"
              style={{ background: 'linear-gradient(to bottom, rgba(99,102,241,0.6), rgba(139,92,246,0.3), rgba(99,102,241,0.1))' }}
            />

            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`relative flex items-start mb-12 last:mb-0 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-6 md:left-1/2 w-3.5 h-3.5 rounded-full -translate-x-1/2 mt-6 z-10"
                  style={{
                    background: `linear-gradient(135deg, ${exp.accent}, ${exp.accent}99)`,
                    boxShadow: `0 0 12px ${exp.accent}80`,
                    border: '2px solid #0A0F1E',
                  }}
                />

                {/* Current indicator */}
                {exp.current && (
                  <div
                    className="absolute left-6 md:left-1/2 w-3.5 h-3.5 rounded-full -translate-x-1/2 mt-6 z-10 animate-ping"
                    style={{ background: exp.accent, opacity: 0.4 }}
                  />
                )}

                {/* Card */}
                <div
                  className={`ml-14 md:ml-0 md:w-[46%] group ${
                    i % 2 === 0 ? 'md:mr-auto md:pr-10' : 'md:ml-auto md:pl-10'
                  }`}
                >
                  <div
                    className="glass-card-hover p-6 rounded-2xl"
                    style={{ borderColor: `${exp.accent}25` }}
                  >
                    {/* Header */}
                    <div className="flex items-start gap-3 mb-4">
                      <div>
                        <div
                          className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold mb-2"
                          style={{ background: exp.tagBg, border: `1px solid ${exp.tagBorder}`, color: exp.tagColor }}
                        >
                          {exp.current && <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5 animate-pulse" />}
                          {exp.type}
                        </div>
                        <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="flex flex-wrap gap-3 mb-4 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5" style={{ color: exp.accent }} />
                        <span className="text-slate-300 font-medium">{exp.company}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" style={{ color: exp.accent }} />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" style={{ color: exp.accent }} />
                        <span>{exp.duration}</span>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: exp.accent }}>
                        Key Responsibilities
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {exp.responsibilities.map((r, ri) => (
                          <li key={ri} className="flex items-start gap-2 text-xs text-slate-400">
                            <span
                              className="w-1 h-1 rounded-full mt-1.5 shrink-0"
                              style={{ background: exp.accent }}
                            />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
