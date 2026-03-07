import { motion } from 'framer-motion'
import { Code, TrendingUp, Users, Check } from 'lucide-react'

const skillCategories = [
  {
    title: 'Technical Tools',
    icon: Code,
    skills: [
      { name: 'MS Excel', level: 95 },
      { name: 'Tally ERP', level: 90 },
      { name: 'Winman', level: 85 },
      { name: 'MS Office', level: 90 }
    ]
  },
  {
    title: 'Financial Skills',
    icon: TrendingUp,
    skills: [
      { name: 'Financial Analysis', level: 90 },
      { name: 'Budgeting', level: 85 },
      { name: 'Audit Procedures', level: 92 },
      { name: 'Tax Compliance', level: 88 },
      { name: 'Reconciliation', level: 90 },
      { name: 'Financial Reporting', level: 85 }
    ]
  },
  {
    title: 'Business Skills',
    icon: Users,
    skills: [
      { name: 'Client Management', level: 88 },
      { name: 'Project Management', level: 82 },
      { name: 'Team Leadership', level: 85 },
      { name: 'Decision Making', level: 80 }
    ]
  }
]

export default function Skills() {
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
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle mx-auto">
            Professional competencies and tools I bring to deliver exceptional results
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
            >
              <div className="card h-full min-h-[320px]">
                {/* Category Header */}
                <div className="flex items-center justify-center gap-3 mb-4 lg:mb-6">
                  <div className="p-2 lg:p-3 bg-accent/10 rounded-xl">
                    <category.icon className="w-5 h-5 lg:h-6 lg:w-6 text-accent" />
                  </div>
                  <h3 className="text-lg lg:text-xl font-bold text-primary">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-3 lg:space-y-4 text-center">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: skillIndex * 0.1 }}
                    >
                      <span className="text-xs lg:text-sm font-medium text-primary">{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Key Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {['Audit Expert', 'Tax Specialist', 'Financial Analyst', 'Client-Focused'].map((highlight, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-md"
            >
              <div className="p-2 bg-accent/10 rounded-lg">
                <Check className="w-4 h-4 text-accent" />
              </div>
              <span className="font-semibold text-primary text-sm">{highlight}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

