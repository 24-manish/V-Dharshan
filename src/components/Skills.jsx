import { motion } from 'framer-motion'
import { Monitor, TrendingUp, Users, Zap } from 'lucide-react'

const skillCategories = [
  {
    title: 'Technical Tools',
    icon: Monitor,
    accent: '#6366F1',
    skills: [
      { name: 'MS Excel', level: 95, color: '#6366F1' },
      { name: 'Tally ERP', level: 90, color: '#8B5CF6' },
      { name: 'Winman', level: 85, color: '#6366F1' },
      { name: 'MS Office Suite', level: 90, color: '#8B5CF6' },
    ],
  },
  {
    title: 'Financial Skills',
    icon: TrendingUp,
    accent: '#8B5CF6',
    skills: [
      { name: 'Financial Analysis', level: 90, color: '#8B5CF6' },
      { name: 'Audit Procedures', level: 92, color: '#6366F1' },
      { name: 'Tax Compliance', level: 88, color: '#8B5CF6' },
      { name: 'Budgeting', level: 85, color: '#6366F1' },
      { name: 'Reconciliation', level: 90, color: '#8B5CF6' },
      { name: 'Financial Reporting', level: 85, color: '#6366F1' },
    ],
  },
  {
    title: 'Business Skills',
    icon: Users,
    accent: '#F59E0B',
    skills: [
      { name: 'Client Management', level: 88, color: '#F59E0B' },
      { name: 'Team Leadership', level: 85, color: '#F59E0B' },
      { name: 'Project Management', level: 82, color: '#F59E0B' },
      { name: 'Decision Making', level: 80, color: '#F59E0B' },
    ],
  },
]

const highlights = [
  { label: 'Audit Expert', icon: Zap, accent: '#6366F1' },
  { label: 'Tax Specialist', icon: TrendingUp, accent: '#8B5CF6' },
  { label: 'Financial Analyst', icon: TrendingUp, accent: '#F59E0B' },
  { label: 'Client-Focused', icon: Users, accent: '#00D4FF' },
]

function SkillBar({ skill, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group"
    >
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-slate-300 font-medium">{skill.name}</span>
        <span className="text-xs font-mono font-bold" style={{ color: skill.color }}>{skill.level}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}99)` }}
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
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
            <span className="section-label">What I know</span>
          </div>
          <h2 className="section-title mb-4">Skills & Expertise</h2>
          <p className="section-subtitle mx-auto">
            Professional competencies and tools I bring to deliver exceptional results
          </p>
        </motion.div>

        {/* Category cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={ci}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="glass-card-hover p-6 rounded-2xl"
              style={{ borderColor: `${cat.accent}20` }}
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${cat.accent}18`, border: `1px solid ${cat.accent}35` }}
                >
                  <cat.icon className="w-5 h-5" style={{ color: cat.accent }} />
                </div>
                <h3 className="font-bold text-white">{cat.title}</h3>
              </div>

              {/* Skill bars */}
              <div className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <SkillBar
                    key={si}
                    skill={skill}
                    delay={ci * 0.1 + si * 0.07}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Highlights row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {highlights.map((h, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
              className="glass-card p-4 flex items-center gap-3 group"
              style={{ borderColor: `${h.accent}20` }}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: `${h.accent}18`, border: `1px solid ${h.accent}30` }}
              >
                <h.icon className="w-4 h-4" style={{ color: h.accent }} />
              </div>
              <span className="text-sm font-semibold text-white">{h.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
