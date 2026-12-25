import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Rise, Title } from './Motion'
import { person } from '../data'

const WEB3FORMS_ACCESS_KEY = 'f271997f-4519-466f-9a7c-819225079bfe'

const links = [
  { title: 'Email', value: person.email, href: `mailto:${person.email}` },
  { title: 'Phone', value: person.phone, href: person.phoneHref },
  { title: 'LinkedIn', value: 'Connect with me', href: person.linkedin, external: true },
  { title: 'Location', value: person.location },
]

function Field({ id, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p id={`${id}-error`} role="alert">{error.message}</p>}
    </div>
  )
}

export default function Contact() {
  const [status, setStatus] = useState(null)
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    setStatus(null)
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
      setStatus(result.success ? 'success' : 'error')
      if (result.success) reset()
    } catch {
      setStatus('error')
    }
  }

  const field = (name, rules) => ({
    id: name,
    ...register(name, rules),
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <section id="contact" className="band navy">
      <div className="wrap contact">
        <div>
          <Title>Get In Touch</Title>
          <Rise as="p" delay={0.1} className="lead">Have a question or want to work together? I'd love to hear from you.</Rise>
          <Rise as="p" delay={0.15}>Feel free to reach out for professional inquiries, collaborations, or to discuss your financial needs.</Rise>
          <ul className="links">
            {links.map((l, i) => (
              <Rise as="li" key={l.title} delay={0.1 + i * 0.07}>
                <span>{l.title}</span>
                {l.href ? (
                  <a href={l.href} {...(l.external && { target: '_blank', rel: 'noopener noreferrer' })}>
                    {l.value} <ArrowUpRight />
                  </a>
                ) : <b>{l.value}</b>}
              </Rise>
            ))}
          </ul>
        </div>

        <Rise delay={0.15}>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <h3>Send a Message</h3>
            <Field id="name" label="Full Name" error={errors.name}>
              <input type="text" autoComplete="name" placeholder="John Doe" {...field('name', { required: 'Name is required' })} />
            </Field>
            <Field id="email" label="Email Address" error={errors.email}>
              <input
                type="email"
                autoComplete="email"
                placeholder="john@example.com"
                {...field('email', {
                  required: 'Email is required',
                  pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Invalid email' },
                })}
              />
            </Field>
            <Field id="message" label="Message" error={errors.message}>
              <textarea rows={4} placeholder="Tell me about your project or inquiry..." {...field('message', { required: 'Message is required' })} />
            </Field>
            <button type="submit" className="btn btn-navy" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : <>Send Message <ArrowRight /></>}
            </button>
            <p className="form-status" role="status">
              {status === 'success' && "Message sent successfully! I'll get back to you soon."}
              {status === 'error' && 'Something went wrong. Please try again.'}
            </p>
          </form>
        </Rise>
      </div>
    </section>
  )
}
