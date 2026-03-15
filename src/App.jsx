import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import HeroSlide from './components/slides/HeroSlide'
import BoiCanhSlide from './components/slides/BoiCanhSlide'
import ThongNhatSlide from './components/slides/ThongNhatSlide'
import DaiHoiIVSlide from './components/slides/DaiHoiIVSlide'
import BienGioiSlide from './components/slides/BienGioiSlide'
import DotPhaSlide from './components/slides/DotPhaSlide'
import CauTraLoiSlide from './components/slides/CauTraLoiSlide'
import KetLuanSlide from './components/slides/KetLuanSlide'
import ToolsSlide from './components/slides/ToolsSlide'

const slides = [
  { id: 'hero', label: 'Mở đầu', Component: HeroSlide },
  { id: 'boicanh', label: 'Bối cảnh lịch sử', Component: BoiCanhSlide },
  { id: 'thongnhat', label: 'Thống nhất đất nước', Component: ThongNhatSlide },
  { id: 'daihoi', label: 'Chủ trương kinh tế', Component: DaiHoiIVSlide },
  { id: 'biengioi', label: 'Bảo vệ Tổ quốc', Component: BienGioiSlide },
  { id: 'dotpha', label: 'Bước đột phá', Component: DotPhaSlide },
  { id: 'cautraloi', label: 'Câu hỏi kiến tạo', Component: CauTraLoiSlide },
  { id: 'ketluan', label: 'Kết luận', Component: KetLuanSlide },
  { id: 'tools', label: 'Công cụ', Component: ToolsSlide },
]

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [direction, setDirection] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const goToSlide = useCallback((index) => {
    if (isTransitioning || index === currentSlide) return
    if (index < 0 || index >= slides.length) return
    setIsTransitioning(true)
    setDirection(index > currentSlide ? 1 : -1)
    setCurrentSlide(index)
    setTimeout(() => setIsTransitioning(false), 750)
  }, [currentSlide, isTransitioning])

  const nextSlide = useCallback(() => goToSlide(currentSlide + 1), [currentSlide, goToSlide])
  const prevSlide = useCallback(() => goToSlide(currentSlide - 1), [currentSlide, goToSlide])

  useEffect(() => {
    let scrollTimeout = null
    const handleWheel = (e) => {
      e.preventDefault()
      if (scrollTimeout) return
      scrollTimeout = setTimeout(() => { scrollTimeout = null }, 850)
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      if (delta > 0) nextSlide()
      else if (delta < 0) prevSlide()
    }

    const handleKey = (e) => {
      if (['ArrowRight', 'ArrowDown', ' ', 'PageDown'].includes(e.key)) {
        e.preventDefault(); nextSlide()
      } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault(); prevSlide()
      }
    }

    let touchStartX = 0, touchStartY = 0
    const handleTouchStart = (e) => {
      touchStartX = e.touches[0].clientX
      touchStartY = e.touches[0].clientY
    }
    const handleTouchEnd = (e) => {
      const dx = touchStartX - e.changedTouches[0].clientX
      const dy = touchStartY - e.changedTouches[0].clientY
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
        if (dx > 0) nextSlide(); else prevSlide()
      } else if (Math.abs(dy) > 50) {
        if (dy > 0) nextSlide(); else prevSlide()
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('keydown', handleKey)
    window.addEventListener('touchstart', handleTouchStart)
    window.addEventListener('touchend', handleTouchEnd)

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('keydown', handleKey)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [nextSlide, prevSlide])

  const CurrentComponent = slides[currentSlide].Component

  return (
    <div className="app">
      <Navbar slides={slides} currentSlide={currentSlide} goToSlide={goToSlide} />

      <div className="slide-container" style={{ perspective: '1200px' }}>
        <AnimatePresence mode="wait" custom={direction}>
          <CurrentComponent key={currentSlide} direction={direction} onNext={nextSlide} />
        </AnimatePresence>
      </div>

      {currentSlide > 0 && (
        <button className="nav-arrow nav-arrow-left" onClick={prevSlide} aria-label="Slide trước">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
      )}
      {currentSlide < slides.length - 1 && (
        <button className="nav-arrow nav-arrow-right" onClick={nextSlide} aria-label="Slide tiếp">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      )}
    </div>
  )
}

export default App
