import { motion } from 'framer-motion'
import './SlideProgress.css'

export default function SlideProgress({ current, total, slides, goToSlide }) {
  return (
    <div className="slide-progress">
      <div className="progress-dots">
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            className={`progress-dot ${idx === current ? 'active' : ''} ${idx < current ? 'visited' : ''}`}
            onClick={() => goToSlide(idx)}
            aria-label={slide.label}
            title={slide.label}
          >
            {idx === current && (
              <motion.div
                className="dot-ring"
                layoutId="dotRing"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
      <div className="progress-counter">
        <span className="progress-current">{String(current + 1).padStart(2, '0')}</span>
        <span className="progress-sep">/</span>
        <span className="progress-total">{String(total).padStart(2, '0')}</span>
      </div>
    </div>
  )
}
