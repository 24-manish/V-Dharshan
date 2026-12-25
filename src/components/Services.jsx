import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import ServiceArt from './ServiceArt'
import { Rise, Title } from './Motion'
import { services } from '../data'

function Card({ service, i, progress }) {
  const last = services.length - 1
  const scale = useTransform(progress, [i / last, 1], [1, 1 - (last - i) * 0.03])
  return (
    <li className="card-slot" style={{ '--i': i }}>
      <motion.article className={`card card-${i}`} style={i < last ? { scale } : undefined}>
        <div>
          <h3>{service.title}</h3>
          {service.tag && <span className="tag">{service.tag}</span>}
          <p>{service.text}</p>
          <ul>{service.features.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
        <ServiceArt name={service.art} />
      </motion.article>
    </li>
  )
}

export default function Services() {
  const list = useRef(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start start', 'end end'] })
  return (
    <section id="services" className="band">
      <div className="wrap">
        <div className="head">
          <Title>Professional Services</Title>
          <Rise as="p" delay={0.15}>Comprehensive financial and accounting solutions tailored to your business needs</Rise>
        </div>
        <ol className="cards" ref={list}>
          {services.map((s, i) => <Card key={s.title} service={s} i={i} progress={scrollYProgress} />)}
        </ol>
        <Rise className="ask">
          <p>Need a custom solution for your business?</p>
          <a href="#contact" className="btn btn-navy">Discuss Your Needs <ArrowRight /></a>
        </Rise>
      </div>
    </section>
  )
}
