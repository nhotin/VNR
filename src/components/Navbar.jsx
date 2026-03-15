import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './Navbar.css'

export default function Navbar({ slides, currentSlide, goToSlide }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >

      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {slides.map((slide, idx) => (
          <li key={slide.id}>
            <button
              className={`nav-link ${idx === currentSlide ? 'active' : ''}`}
              onClick={() => { goToSlide(idx); setMenuOpen(false) }}
            >
              {slide.label}
              {idx === currentSlide && (
                <motion.div
                  className="nav-indicator"
                  layoutId="navIndicator"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          </li>
        ))}
      </ul>

      <button
        className={`nav-toggle ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menu"
      >
        <span /><span /><span />
      </button>
    </motion.nav>
  )
}
