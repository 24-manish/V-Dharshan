import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { Rise, Title, ease } from './Motion'
import { experience } from '../data'

export default function Experience() {
  const list = useRef(null)
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 70%', 'end 70%'] })
  return (
    <section id="experience" className="band navy">
      <div className="wrap">
        <div className="head">
          <Title>Professional Experience</Title>
          <Rise as="p" delay={0.15}>Building expertise through practical exposure across chartered accountancy domains</Rise>
        </div>

        <div className="jobs" ref={list}>
          <div className="thread"><motion.i style={{ scaleY: scrollYProgress }} /></div>
          {experience.map((job) => (
            <article className="job" key={job.company}>
              <span className={job.current ? 'knot knot-now' : 'knot'} aria-hidden="true" />
              <Rise>
                <p className="job-when">{job.duration}</p>
                <h3>{job.company}</h3>
                <p>{job.role}, {job.location}</p>
                <p className="job-type">{job.type}</p>
              </Rise>
              <motion.ul
                aria-label="Key responsibilities"
                initial="hide"
                whileInView="show"
                viewport={{ once: true, margin: '0px 0px -18% 0px' }}
                transition={{ staggerChildren: 0.14 }}
              >
                {job.work.map((w) => (
                  <motion.li
                    key={w}
                    variants={{ hide: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0 } }}
                    transition={{ duration: 0.6, ease }}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <motion.path
                        d="M3 13l6 7L21 4"
                        variants={{ hide: { pathLength: 0 }, show: { pathLength: 1 } }}
                        transition={{ duration: 0.45, delay: 0.2, ease }}
                      />
                    </svg>
                    {w}
                  </motion.li>
                ))}
              </motion.ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
