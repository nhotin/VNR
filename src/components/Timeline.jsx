import { motion } from 'framer-motion'
import './Timeline.css'

export default function Timeline({ slides, currentSlide, goToSlide }) {
  const progress = (currentSlide / (slides.length - 1)) * 100

  return (
    <div className="timeline">
      <div className="timeline-track">
        <motion.div
          className="timeline-progress"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            className={`timeline-node ${idx === currentSlide ? 'active' : ''} ${idx < currentSlide ? 'visited' : ''}`}
            style={{ left: `${(idx / (slides.length - 1)) * 100}%` }}
            onClick={() => goToSlide(idx)}
            title={slide.label}
          >
            {idx === currentSlide && (
              <motion.div
                className="node-pulse"
                animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
            {slide.year && <span className="node-year">{slide.year}</span>}
          </button>
        ))}
      </div>
      <div className="timeline-labels">
        <span>1975</span>
        <span>Đổi Mới 1986</span>
      </div>
    </div>
  )
}
