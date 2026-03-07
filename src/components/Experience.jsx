import { motion } from 'framer-motion'
import { Briefcase, MapPin, Calendar } from 'lucide-react'

const experiences = [
  {
    type: 'industrial_training',
    role: 'CA Industrial Trainee  ',
    company: 'Philips Global Services',
    location: 'Chennai',
    duration: 'Feb 2026 - Present',
    responsibilities: [
      'Record to Report (RTR) operations',
      'Handling Health Services accounts for Europe division',
      'BSAR reconciliations',
      'Month-end closing activities',
      'Audit assistance',
      'Coordination with global finance teams'
    ]
  },
  {
    type: 'articleship',
    role: 'Articleship',
    company: 'P Srinivasan and Co',
    location: 'Bengaluru',
    duration: 'Sep 2024 - Jan 2026',
    responsibilities: [
      'Statutory audits',
      'Tax audits',
      'Internal audits',
      'GST filing',
      'TDS compliance',
      'ROC filings',
      'Income tax returns',
      'Financial statement preparation',
      'Client coordination'
    ]
  },
  {
    type: 'internship',
    role: 'Intern',
    company: 'Ananth and Shravan Associates',
    location: 'Bengaluru',
    duration: 'May 2023 – July 2023',
    responsibilities: [
      'Audit procedures',
      'Accounting entries',
      'Payroll',
      'Financial reconciliation',
      'GST and income tax support'
    ]
  }
]

export default function Experience() {
  return (
    <div className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle mx-auto">
            Building expertise through practical exposure in chartered accountancy
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-accent/50 to-accent/30" />

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`relative flex items-center mb-12 last:mb-0 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-accent rounded-full border-4 border-white shadow-lg transform -translate-x-1/2 z-10" />

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 md:w-[45%] ${
                  index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                }`}>
                  <div className="card">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full mb-2 ${
                          exp.type === 'articleship' 
                            ? 'bg-accent/20 text-accent' 
                            : exp.type === 'industrial_training'
                            ? 'bg-violet-500/20 text-violet-600'
                            : 'bg-sky-500/20 text-sky-600'
                        }`}>
                          {exp.type === 'articleship' ? 'Articleship' : exp.type === 'industrial_training' ? 'Industrial Training' : 'Internship'}
                        </span>
                        <h3 className="text-xl font-bold text-primary">{exp.role}</h3>
                      </div>
                    </div>

                    {/* Company Info */}
                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 mb-4 text-sm text-text-secondary">
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        <span className="text-xs sm:text-sm">{exp.company}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span className="text-xs sm:text-sm">{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span className="text-xs sm:text-sm">{exp.duration}</span>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <div>
                      <h4 className="text-sm font-semibold text-primary mb-2">Key Responsibilities:</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {exp.responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-text-secondary">
                            <span className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 flex-shrink-0" />
                            <span>{resp}</span>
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

