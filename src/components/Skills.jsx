import { motion } from 'framer-motion'
import { Count, Rise, Title, ease } from './Motion'
import { skills, strengths } from '../data'

export default function Skills() {
  return (
    <section id="skills">
      <div className="band">
        <div className="wrap">
          <div className="head skills-head">
            <div>
              <Title>Skills & Expertise</Title>
              <Rise as="p" delay={0.15}>Professional competencies and tools I bring to deliver exceptional results</Rise>
            </div>
            <motion.ul
              className="strengths"
              initial="hide"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delayChildren: 0.3, staggerChildren: 0.18 }}
            >
              {strengths.map((t) => (
                <motion.li key={t} variants={{ hide: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0 } }} transition={{ duration: 0.6, ease }}>
                  <svg viewBox="0 0 40 40" aria-hidden="true">
                    <motion.circle
                      cx="20" cy="20" r="20"
                      variants={{ hide: { scale: 0 }, show: { scale: 1 } }}
                      transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                    />
                    <motion.path
                      d="M11 21l6 6l12 -14"
                      variants={{ hide: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1 } }}
                      transition={{ duration: 0.4, delay: 0.25, ease }}
                    />
                  </svg>
                  {t}
                </motion.li>
              ))}
            </motion.ul>
          </div>
          <div className="skills">
            {skills.map((group, gi) => (
              <Rise key={group.title} delay={gi * 0.1}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map(([name, level], i) => (
                    <li key={name}>
                      <span>{name}</span>
                      <b><Count to={level} suffix="%" /></b>
                      <div className="meter">
                        <motion.i
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: level / 100 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.4, delay: 0.1 + i * 0.07, ease }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </Rise>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
