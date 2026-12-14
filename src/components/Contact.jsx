import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { Mail, Phone, Linkedin, Send, CheckCircle, AlertCircle, MapPin, ArrowUpRight } from 'lucide-react'

const WEB3FORMS_ACCESS_KEY = 'f271997f-4519-466f-9a7c-819225079bfe'

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
    accent: '#6366F1',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'v.dharshan015@gmail.com',
    href: 'mailto:v.dharshan015@gmail.com',
    accent: '#8B5CF6',
  },
  {
    icon: Linkedin,
    title: 'LinkedIn',
    value: 'Connect with me',
    href: 'https://www.linkedin.com/in/v-dharshan-282670268/',
    accent: '#0EA5E9',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Bengaluru, India',
    href: null,
    accent: '#F59E0B',
  },
]

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    setSubmitStatus(null)
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Contact Form Submission from ${data.name}`,
          from_name: data.name,
          email: data.email,
          message: data.message,
        }),
      })
      const result = await response.json()
      setSubmitStatus(result.success ? 'success' : 'error')
      if (result.success) reset()
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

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
            <span className="section-label">Let's talk</span>
          </div>
          <h2 className="section-title mb-4">Get In Touch</h2>
          <p className="section-subtitle mx-auto">
            Have a question or want to work together? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">

          {/* Left — contact info */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Info header */}
            <div
              className="glass-card p-6 rounded-2xl mb-6"
              style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(13,20,36,0.8))' }}
            >
              <h3 className="text-lg font-bold text-white mb-2">Contact Information</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Feel free to reach out for professional inquiries, collaborations, or to discuss your financial needs.
              </p>
            </div>

            {/* Contact cards */}
            {contactInfo.map((info, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                {info.href ? (
                  <a
                    href={info.href}
                    target={info.href?.startsWith('http') ? '_blank' : undefined}
                    rel={info.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="glass-card-hover flex items-center gap-4 p-4 rounded-xl group"
                    style={{ borderColor: `${info.accent}20` }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: `${info.accent}15`, border: `1px solid ${info.accent}30` }}
                    >
                      <info.icon className="w-5 h-5" style={{ color: info.accent }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-slate-500 font-medium">{info.title}</div>
                      <div className="text-sm text-white font-semibold truncate">{info.value}</div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-white transition-colors shrink-0" />
                  </a>
                ) : (
                  <div
                    className="glass-card flex items-center gap-4 p-4 rounded-xl"
                    style={{ borderColor: `${info.accent}20` }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: `${info.accent}15`, border: `1px solid ${info.accent}30` }}
                    >
                      <info.icon className="w-5 h-5" style={{ color: info.accent }} />
                    </div>
                    <div>
                      <div className="text-xs text-slate-500 font-medium">{info.title}</div>
                      <div className="text-sm text-white font-semibold">{info.value}</div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-3"
          >
            <div
              className="glass-card p-7 sm:p-8 rounded-2xl"
              style={{ borderColor: 'rgba(99,102,241,0.2)' }}
            >
              <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>

              {/* Status messages */}
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl mb-6 text-sm"
                  style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', color: '#86EFAC' }}
                >
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  Message sent successfully! I'll get back to you soon.
                </motion.div>
              )}
              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl mb-6 text-sm"
                  style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#FCA5A5' }}
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  Something went wrong. Please try again.
                </motion.div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-widest">Full Name</label>
                    <input
                      type="text"
                      {...register('name', { required: 'Name is required' })}
                      className={`input-field ${errors.name ? 'border-red-500/50' : ''}`}
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-widest">Email Address</label>
                    <input
                      type="email"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email' }
                      })}
                      className={`input-field ${errors.email ? 'border-red-500/50' : ''}`}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-widest">Message</label>
                  <textarea
                    rows={5}
                    {...register('message', { required: 'Message is required' })}
                    className={`input-field resize-none ${errors.message ? 'border-red-500/50' : ''}`}
                    placeholder="Tell me about your project or inquiry..."
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
                </div>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-4 text-base disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
