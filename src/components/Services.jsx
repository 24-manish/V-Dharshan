import { motion } from 'framer-motion'
import { Calculator, FileText, TrendingUp, BookOpen, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Calculator,
    title: 'GST Filing',
    description: 'Preparation and filing of GST returns including GSTR-1 and GSTR-3B, GST reconciliation, compliance support, and advisory.',
    features: ['GSTR-1 & GSTR-3B Filing', 'GST Reconciliation', 'Compliance Support', 'Tax Advisory']
  },
  {
    icon: FileText,
    title: 'Income Tax Filing',
    description: 'Preparation and filing of ITR for individuals, firms, trusts, societies, and companies with proper compliance and tax optimization.',
    features: ['Individual ITR', 'Corporate Tax Returns', 'Tax Optimization', 'Compliance']
  },
  {
    icon: TrendingUp,
    title: 'Tax Advisory',
    description: 'Guidance on tax planning, regulatory compliance, documentation, and tax efficiency strategies.',
    features: ['Tax Planning', 'Regulatory Compliance', 'Documentation', 'Efficiency Strategies']
  },
  {
    icon: BookOpen,
    title: 'Accounting Advisory',
    description: 'Support in maintaining books of accounts, reconciliations, financial reporting, and accounting processes using Tally and Excel.',
    features: ['Book Maintenance', 'Financial Reporting', 'Reconciliation', 'Tally & Excel']
  }
]

export default function Services() {
  return (
    <div className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="section-title">Professional Services</h2>
          <p className="section-subtitle mx-auto">
            Comprehensive financial and accounting solutions tailored to your business needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 lg:gap-8 px-2 md:px-0">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="card h-full border-2 border-transparent hover:border-accent/30">
                <div className="flex items-start gap-3 md:gap-4 mb-3 md:mb-4">
                  <div className="p-3 md:p-4 bg-gradient-to-br from-accent to-sky-600 rounded-xl md:rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg md:text-xl font-bold text-primary mb-1 md:mb-2">{service.title}</h3>
                    <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="mt-3 md:mt-4 pt-3 md:pt-4 border-t border-gray-100">
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-2 md:px-3 py-1 bg-accent/10 text-accent text-xs md:text-sm font-medium rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.div
                  className="flex items-center gap-2 mt-4 md:mt-6 text-accent font-semibold"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1, x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-sm md:text-base">Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

