import { motion } from 'framer-motion'
import { ease } from './Motion'

// Small line drawings of the work itself. Each plays when its card comes into view.
const draw = (delay, duration = 0.7) => ({
  variants: {
    hide: { pathLength: 0, opacity: 0 },
    show: { pathLength: 1, opacity: 1, transition: { pathLength: { duration, delay, ease }, opacity: { duration: 0.01, delay } } },
  },
})
const grow = (delay) => ({
  variants: { hide: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.6, delay, ease } } },
  style: { originX: 0 },
})
const pop = (delay) => ({
  variants: { hide: { scale: 0 }, show: { scale: 1, transition: { type: 'spring', stiffness: 260, damping: 16, delay } } },
})

const tick = (x, y) => `M${x - 8} ${y}l6 6l11 -13`

// Two books matched entry by entry.
function Reconcile() {
  const left = [92, 70, 104, 60, 84]
  const order = [1, 0, 2, 4, 3]
  return left.map((w, i) => {
    const y = 40 + i * 55
    const to = 40 + order[i] * 55
    return (
      <g key={i}>
        <motion.rect className="solid" x="10" y={y - 9} width={w} height="18" {...grow(i * 0.08)} />
        <motion.rect className="solid" x="276" y={to - 9} width={w} height="18" {...grow(i * 0.08)} />
        <motion.path d={`M${w + 20} ${y}C190 ${y} 170 ${to} 234 ${to}`} {...draw(0.5 + i * 0.2)} />
        <motion.circle className="accent" cx="250" cy={to} r="17" {...pop(0.9 + i * 0.2)} />
        <motion.path className="on-accent" d={tick(250, to)} {...draw(1.05 + i * 0.2, 0.3)} />
      </g>
    )
  })
}

// A return being filled in, checked and sealed.
function Form() {
  return (
    <>
      <motion.path d="M80 12H250L312 74V298H80Z M250 12V74H312" {...draw(0, 1.2)} />
      {[100, 142, 184, 226].map((y, i) => (
        <g key={y}>
          <motion.rect x="104" y={y - 11} width="22" height="22" {...draw(0.5 + i * 0.12)} />
          <motion.rect className="solid" x="142" y={y - 5} width={[140, 104, 126, 82][i]} height="10" {...grow(0.7 + i * 0.18)} />
          <motion.path d={tick(114, y)} {...draw(1 + i * 0.18, 0.3)} />
        </g>
      ))}
      <motion.circle className="accent" cx="300" cy="262" r="42" {...pop(1.9)} />
      <motion.path className="on-accent" d="M280 262l14 15l28 -32" {...draw(2.1, 0.4)} />
    </>
  )
}

// Several routes, one chosen.
function Plan() {
  const routes = ['M30 160C120 160 120 40 210 40H340', 'M30 160C120 160 120 120 210 120H340', 'M30 160C120 160 120 280 210 280H340']
  return (
    <>
      {routes.map((d, i) => <motion.path key={d} d={d} className="faint" {...draw(0.2 + i * 0.15, 1)} />)}
      <motion.path className="route" d="M30 160C120 160 120 200 210 200H322" {...draw(0.9, 1.3)} />
      {[40, 120, 280].map((y, i) => <motion.circle key={y} className="hollow" cx="340" cy={y} r="9" {...pop(1 + i * 0.1)} />)}
      <motion.circle className="solid" cx="30" cy="160" r="13" {...pop(0)} />
      <motion.circle className="accent" cx="340" cy="200" r="26" {...pop(2)} />
      <motion.path className="on-accent" d={tick(340, 200)} {...draw(2.15, 0.3)} />
    </>
  )
}

// A T-account whose two sides come out equal.
function Balance() {
  const debit = [70, 34, 60, 36]
  const credit = [44, 90, 66]
  const stack = (heights, x, d0) => {
    let y = 262
    return heights.map((h, i) => {
      y -= h
      return (
        <motion.rect
          key={i}
          className={i % 2 ? 'accent' : 'solid'}
          x={x}
          y={y + 2}
          width="118"
          height={h - 4}
          variants={{
            hide: { y: -120, opacity: 0 },
            show: { y: 0, opacity: 1, transition: { duration: 0.6, delay: d0 + i * 0.25, ease } },
          }}
        />
      )
    })
  }
  return (
    <>
      <motion.path d="M20 40H350M185 40V262" {...draw(0, 0.9)} />
      {stack(debit, 46, 0.5)}
      {stack(credit, 206, 0.65)}
      <motion.path d="M30 278H340" {...draw(1.7)} />
      <motion.path d="M30 288H340" {...draw(1.85)} />
    </>
  )
}

const art = { reconcile: Reconcile, form: Form, plan: Plan, balance: Balance }

export default function ServiceArt({ name }) {
  const Art = art[name]
  return (
    <motion.svg
      className="art"
      viewBox="0 0 390 310"
      aria-hidden="true"
      initial="hide"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
    >
      <Art />
    </motion.svg>
  )
}
