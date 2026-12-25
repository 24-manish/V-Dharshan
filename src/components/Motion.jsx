import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

export function Rise({ children, delay = 0, className, as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </Tag>
  )
}

/** Heading whose words slide up from behind a mask. */
export function Title({ children, id }) {
  return (
    <motion.h2
      id={id}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ staggerChildren: 0.09 }}
      aria-label={children}
    >
      {children.split(' ').map((word, i) => (
        <span className="mask" key={i} aria-hidden="true">
          <motion.span
            variants={{ hide: { y: '115%' }, show: { y: 0 } }}
            transition={{ duration: 0.9, ease }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  )
}

export function Count({ to, suffix = '' }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!seen) return
    if (reduce) return setN(to)
    const run = animate(0, to, { duration: 1.4, ease, onUpdate: (v) => setN(Math.round(v)) })
    return () => run.stop()
  }, [seen, reduce, to])

  return (
    <span ref={ref}>
      <span aria-hidden="true">{n}{suffix}</span>
      <span className="sr-only">{to}{suffix}</span>
    </span>
  )
}

/** The accountant's double underline that closes a total. */
export function DoubleRule({ delay = 0 }) {
  return (
    <span className="double-rule" aria-hidden="true">
      {[0, 0.15].map((d) => (
        <motion.i
          key={d}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: delay + d, ease }}
        />
      ))}
    </span>
  )
}
