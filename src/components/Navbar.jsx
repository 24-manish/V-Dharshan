import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import Logo from './Logo'
import { ease } from './Motion'
import { person, sections } from '../data'

const half = sections.length / 2

function Links({ items, active }) {
  return (
    <div className="nav-side">
      {items.map((s) => {
        const label = s.id === 'contact' ? 'Contact Me' : s.name
        return (
          <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}>
            {/* The gold copy of the label rolls up on hover */}
            <span className="roll" data-label={label}><span>{label}</span></span>
          </a>
        )
      })}
    </div>
  )
}

export default function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  const [atTop, setAtTop] = useState(() => window.scrollY < 40)
  const [hidden, setHidden] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const moved = y - (scrollY.getPrevious() ?? 0)
    setAtTop(y < 40)
    // Ignore tiny movements so the bar doesn't flicker.
    if (y < 160) setHidden(false)
    else if (Math.abs(moved) > 3) setHidden(moved > 0)
  })

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const wide = window.matchMedia('(min-width: 901px)')
    const close = () => setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
    }
  }, [open])

  const state = [atTop && !open && 'nav-top', hidden && !open && 'nav-hidden'].filter(Boolean).join(' ')

  return (
    <>
      <header className={`nav ${state}`} onFocus={() => setHidden(false)}>
        <nav className="nav-row" aria-label="Main">
          <Links items={sections.slice(0, half)} active={active} />
          <a href="#home" className="crest" aria-label={`${person.name}, back to top`} onClick={() => setOpen(false)}>
            <Logo />
            <span>{person.name}</span>
          </a>
          <Links items={sections.slice(half)} active={active} />
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <i /><i />
          </button>
        </nav>
        <motion.div className="nav-progress" style={{ scaleX: scrollYProgress }} />
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu"
            className="menu"
            aria-label="Mobile"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <Logo className="menu-mark" />
            {sections.map((s, i) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="mask"
                aria-current={active === s.id ? 'true' : undefined}
                onClick={() => {
                  // Unlock before the browser follows the anchor.
                  document.body.style.overflow = ''
                  setOpen(false)
                }}
              >
                <motion.span
                  initial={{ y: '115%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.06, ease }}
                >
                  {s.name}
                </motion.span>
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
