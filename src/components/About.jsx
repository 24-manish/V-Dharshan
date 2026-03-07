import { motion } from 'framer-motion'
import { User, Award, TrendingUp, Shield } from 'lucide-react'

const highlights = [
  {
    icon: User,
    title: 'Client-Focused Approach',
    description: 'Dedicated to understanding and meeting unique client needs across diverse industries.'
  },
  {
    icon: Award,
    title: 'CA Final Candidate',
    description: 'Pursuing Chartered Accountancy with a strong academic foundation.'
  },
  {
    icon: TrendingUp,
    title: 'Financial Expertise',
    description: 'Proficient in financial analysis, auditing, and tax compliance.'
  },
  {
    icon: Shield,
    title: 'Regulatory Compliance',
    description: 'In-depth knowledge of Indian tax laws and statutory requirements.'
  }
]

export default function About() {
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
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle mx-auto">
            Aspiring Chartered Accountant focused on driving financial precision and strategic growth.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-6 sm:p-8 text-white">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Professional Summary</h3>
              <p className="text-gray-300 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                I'm a CA Final candidate based in Bengaluru, driven by a deep interest in accounting, auditing, and taxation. During my articleship at a mid-sized firm, I had the opportunity to work closely with diverse clients and industries, which helped me build a strong and practical understanding of India's financial and regulatory landscape.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base">
                Over the years, I've developed hands-on experience in statutory audits, tax audits, GST and TDS compliance, and the preparation of financial statements. My work has spanned individuals, firms, and companies across various sectors giving me a well-rounded view of how finance functions in real business environments.
              </p>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8">
                <div className="bg-white/10 rounded-xl p-3 sm:p-4">
                  <div className="text-2xl sm:text-3xl font-bold text-accent">2+</div>
                  <div className="text-xs sm:text-sm text-gray-300">Years Experience</div>
                </div>
                <div className="bg-white/10 rounded-xl p-3 sm:p-4">
                  <div className="text-2xl sm:text-3xl font-bold text-accent">100+</div>
                  <div className="text-xs sm:text-sm text-gray-300">Clients Served</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid gap-4 sm:gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="card group"
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-2.5 sm:p-3 bg-accent/10 rounded-xl group-hover:bg-accent group-hover:text-white transition-colors">
                    <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-semibold text-primary mb-1 sm:mb-2">{item.title}</h4>
                    <p className="text-text-secondary text-sm">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

