import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { D_PATH, V_PATH } from './Logo'
import { DoubleRule, ease } from './Motion'
import { person } from '../data'

// A point in the middle of the V's thick stroke: the camera flies into it.
const AIM = { x: 472, y: 500 }
const NAV = 72
const BOX = { x: 154, y: 143, w: 642, h: 604 }

/** Where the logo rests, in pixels, for a given stage size.
 *  On narrow screens it fills the gap between the nav and the text. */
function restingPlace(w, h, copyTop) {
  if (w > 900 || h <= 500) {
    const scale = Math.min((w * 0.44) / BOX.w, (h * 0.72) / BOX.h)
    return { scale, left: w * 0.95 - BOX.w * scale, top: (h + NAV - BOX.h * scale) / 2 }
  }
  const gap = Math.max(copyTop - NAV, 60)
  const scale = Math.min((w * 0.72) / BOX.w, (gap - 32) / BOX.h)
  return { scale, left: (w - BOX.w * scale) / 2, top: NAV + (gap - BOX.h * scale) / 2 }
}

export default function Hero() {
  const track = useRef(null)
  const stage = useRef(null)
  const copy = useRef(null)
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight, copyTop: 0 })
  const reduce = useReducedMotion()

  useLayoutEffect(() => {
    const ro = new ResizeObserver(() =>
      setSize({ w: stage.current.clientWidth, h: stage.current.clientHeight, copyTop: copy.current.offsetTop })
    )
    ro.observe(stage.current)
    ro.observe(copy.current)
    return () => ro.disconnect()
  }, [])

  const { scrollYProgress: p } = useScroll({ target: track, offset: ['start start', 'end end'] })

  const { w, h, copyTop } = size
  const rest = restingPlace(w, h, copyTop)
  const from = { x: rest.left + (AIM.x - BOX.x) * rest.scale, y: rest.top + (AIM.y - BOX.y) * rest.scale }
  // The stroke is about 60 units across, so this makes it wider than the screen's diagonal.
  const zoom = Math.hypot(w, h) / 50 / rest.scale

  // Written as an SVG attribute, not CSS, so the logo stays sharp at any zoom.
  const camera = useRef(null)
  const aimCamera = (v) => {
    const t = reduce ? 0 : Math.min(v / 0.62, 1)
    const pan = t * t * (3 - 2 * t)
    const x = from.x + (w / 2 - from.x) * pan
    const y = from.y + (h / 2 - from.y) * pan
    const s = rest.scale * Math.pow(zoom, t * t)
    camera.current.setAttribute('transform', `translate(${x} ${y}) scale(${s}) translate(${-AIM.x} ${-AIM.y})`)
  }
  useMotionValueEvent(p, 'change', aimCamera)
  useLayoutEffect(() => aimCamera(p.get()))
  const copyOpacity = useTransform(p, [0, 0.2], [1, 0])
  const copyY = useTransform(p, [0, 0.2], [0, -80])
  const copyEvents = useTransform(p, (v) => (v > 0.15 ? 'none' : 'auto'))
  const flood = useTransform(p, [0.57, 0.62], [0, 1])
  const lineOpacity = useTransform(p, [0.62, 0.74], [0, 1])
  const lineY = useTransform(p, [0.62, 0.8], [70, 0])

  const enter = (delay) => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  })

  return (
    <section id="home" ref={track} className={reduce ? 'hero hero-still' : 'hero'}>
      <div className="stage" ref={stage}>
        <svg className="hero-logo" aria-hidden="true">
          <g ref={camera}>
            <motion.path
              d={D_PATH}
              fill="var(--navy)"
              stroke="var(--navy)"
              strokeWidth="2"
              initial={{ pathLength: 0, fillOpacity: 0 }}
              animate={{ pathLength: 1, fillOpacity: 1 }}
              transition={{ pathLength: { duration: 1.5, ease: 'easeInOut' }, fillOpacity: { duration: 0.6, delay: 1.1 } }}
            />
            <motion.path
              d={V_PATH}
              fill="var(--gold)"
              initial={{ y: -1100 }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 1, ease }}
            />
          </g>
        </svg>

        <motion.div ref={copy} className="hero-copy" style={reduce ? undefined : { opacity: copyOpacity, y: copyY, pointerEvents: copyEvents }}>
          <motion.p className="status" {...enter(0.3)}><i />{person.status}</motion.p>
          <h1 aria-label={person.name}>
            {person.name.split(' ').map((word, wi) => (
              <span className="mask" key={word} aria-hidden="true">
                {[...word].map((c, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: '115%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.4 + (i + wi * 8) * 0.05, ease }}
                  >
                    {c}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
          <DoubleRule delay={0.9} />
          <motion.p className="role" {...enter(0.9)}>{person.role}<br />{person.fields}</motion.p>
          <motion.p className="intro" {...enter(1.05)}>{person.intro}</motion.p>
          <motion.div className="actions" {...enter(1.2)}>
            <a href="#contact" className="btn btn-navy">Get in Touch <ArrowRight /></a>
            <a href="#services" className="btn btn-line">Explore Services</a>
          </motion.div>
        </motion.div>

        {!reduce && (
          <>
            <motion.a href="#about" className="scroll-cue" style={{ opacity: copyOpacity, pointerEvents: copyEvents }}>
              Scroll <ArrowDown />
            </motion.a>
            <motion.div className="flood" style={{ opacity: flood }} />
            <motion.p className="statement" style={{ opacity: lineOpacity, y: lineY }}>{person.statement}</motion.p>
          </>
        )}
      </div>
      {reduce && <p className="statement statement-still">{person.statement}</p>}
    </section>
  )
}
