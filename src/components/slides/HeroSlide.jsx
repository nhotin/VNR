import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { slideVariants, fadeUp } from '../../animations'

function TypingText({ text, delay = 0, speed = 50, className = '' }) {
  const [displayed, setDisplayed] = useState('')
  useEffect(() => {
    const timeout = setTimeout(() => {
      let i = 0
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1))
        i++
        if (i >= text.length) clearInterval(interval)
      }, speed)
      return () => clearInterval(interval)
    }, delay)
    return () => clearTimeout(timeout)
  }, [text, delay, speed])
  return <span className={className}>{displayed}<span className="typing-cursor">|</span></span>
}

export default function HeroSlide({ direction, onNext }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, rawX: 0, rawY: 0 })
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    const handleMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 15,
        y: (e.clientY / window.innerHeight - 0.5) * 10,
        rawX: e.clientX,
        rawY: e.clientY,
      })
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  const toggleAudio = (e) => {
    e.stopPropagation()
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true)
      }).catch(err => {
        console.log('Audio play error:', err)
      })
    }
  }

  return (
    <motion.section
      className="slide hero-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <motion.div
        className="hero-bg-wrapper"
        animate={{ x: mousePos.x, y: mousePos.y, scale: 1.06 }}
        transition={{ type: 'spring', stiffness: 40, damping: 25 }}
      >
        <motion.img
          src="/hero.png"
          alt="Thống nhất đất nước 1975"
          className="hero-bg-img"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1.06 }}
          transition={{ duration: 8, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
        />
      </motion.div>
      <div className="hero-overlay" />

      <motion.div
        className="hero-cursor-glow"
        animate={{
          x: mousePos.rawX - 150,
          y: mousePos.rawY - 150,
        }}
        transition={{ type: 'spring', stiffness: 60, damping: 30, mass: 0.5 }}
        style={{
          position: 'absolute',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(218, 37, 29, 0.12) 0%, rgba(218, 37, 29, 0.04) 40%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 1,
          filter: 'blur(20px)',
        }}
      />

      <div className="hero-particles">
        {Array.from({ length: 15 }).map((_, i) => {
          const angle = (i / 15) * Math.PI * 2
          const radius = 40 + Math.random() * 80
          return (
            <motion.div
              key={i}
              className="particle"
              animate={{
                x: mousePos.rawX + Math.cos(angle) * radius - 3,
                y: mousePos.rawY + Math.sin(angle) * radius - 3,
                opacity: [0, 0.6, 0],
                scale: [0.3, 1, 0.3],
              }}
              transition={{
                x: { type: 'spring', stiffness: 30 + i * 2, damping: 20 },
                y: { type: 'spring', stiffness: 30 + i * 2, damping: 20 },
                opacity: { duration: 3 + Math.random() * 2, repeat: Infinity, delay: i * 0.2 },
                scale: { duration: 3 + Math.random() * 2, repeat: Infinity, delay: i * 0.2 },
              }}
              style={{
                position: 'absolute',
                width: 3 + Math.random() * 4,
                height: 3 + Math.random() * 4,
                left: 0,
                top: 0,
              }}
            />
          )
        })}
      </div>

      <div className="hero-content">
        <motion.div className="hero-badge" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          LỊCH SỬ VIỆT NAM • 1975–1986
        </motion.div>

        <motion.h1 className="hero-title" variants={fadeUp} initial="hidden" animate="visible" custom={0.5}>
          <span className="line1">Cơ chế Bao cấp</span>
          <motion.span
            className="line2"
            initial={{ opacity: 0, scale: 0.8, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.8, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            Tất yếu hay Sai lầm?
          </motion.span>
        </motion.h1>

        <motion.div className="hero-typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
          <TypingText text="Chủ quan duy ý chí hay bài học từ thực tiễn?" delay={1800} speed={55} className="typing-line" />
        </motion.div>

        <motion.p className="hero-subtitle" variants={fadeUp} initial="hidden" animate="visible" custom={3}>
          Sau đại thắng mùa Xuân năm 1975, Tổ quốc hoàn toàn độc lập, thống nhất. Tuy nhiên, bối cảnh lúc bấy giờ vô cùng ngổn ngang với trình độ kinh tế thấp, hậu quả chiến tranh nặng nề và sự bao vây cấm vận.
        </motion.p>

        <motion.div className="hero-intro-story glass-card" variants={fadeUp} initial="hidden" animate="visible" custom={3.5}>
          <div className="glass-border" />
          <p>
            Đây là câu chuyện về một giai đoạn đầy biến động, nơi những quyết sách kinh tế vừa mang tính lịch sử, vừa để lại những bài học sâu sắc cho công cuộc Đổi mới sau này.
          </p>
        </motion.div>

        {/* Hidden audio element */}
        <audio
          ref={audioRef}
          src={encodeURI('/media/xerao.mp4')}
          preload="auto"
          onEnded={() => setIsPlaying(false)}
          onError={(e) => console.log('Audio error:', e)}
          onTimeUpdate={() => {
            if (audioRef.current) {
              const pct = (audioRef.current.currentTime / audioRef.current.duration) * 100
              const bar = document.getElementById('podcast-progress')
              if (bar) bar.style.width = pct + '%'
              const timeEl = document.getElementById('podcast-time')
              if (timeEl) {
                const cur = audioRef.current.currentTime
                const dur = audioRef.current.duration || 0
                const fmt = (s) => {
                  const m = Math.floor(s / 60)
                  const sec = Math.floor(s % 60)
                  return m + ':' + String(sec).padStart(2, '0')
                }
                timeEl.textContent = fmt(cur) + ' / ' + fmt(dur)
              }
            }
          }}
        />

        {/* Two pill buttons on same row */}
        <motion.div className="hero-actions" variants={fadeUp} initial="hidden" animate="visible" custom={3.5}>
          <motion.button
            className="hero-pill"
            onClick={toggleAudio}
            type="button"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(218, 37, 29, 0.2)' }}
            whileTap={{ scale: 0.96 }}
          >
            {isPlaying ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21" /></svg>
            )}
            <span>Podcast</span>
            {isPlaying && (
              <div className="audio-bars">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="audio-bar"
                    animate={{ height: [3, 11 + Math.random() * 7, 3] }}
                    transition={{ duration: 0.5 + Math.random() * 0.3, repeat: Infinity, delay: i * 0.08 }}
                  />
                ))}
              </div>
            )}
          </motion.button>

          <motion.button
            className="hero-pill hero-pill-primary"
            onClick={onNext}
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(218, 37, 29, 0.2)' }}
            whileTap={{ scale: 0.96 }}
          >
            <span>Bắt đầu thuyết trình</span>
            <motion.svg
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <path d="M9 18l6-6-6-6" />
            </motion.svg>
          </motion.button>
        </motion.div>

        {/* Seek bar below buttons when playing */}
        {isPlaying && (
          <motion.div className="podcast-seek-row" initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>
            <div
              className="seek-track"
              onClick={(e) => {
                if (!audioRef.current) return
                const rect = e.currentTarget.getBoundingClientRect()
                const pct = (e.clientX - rect.left) / rect.width
                audioRef.current.currentTime = pct * audioRef.current.duration
              }}
            >
              <div className="seek-fill" id="podcast-progress" />
            </div>
            <span className="podcast-time" id="podcast-time">0:00 / 0:00</span>
          </motion.div>
        )}
      </div>

      <motion.div className="scroll-hint horizontal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }}>
        <motion.div className="scroll-arrow" animate={{ x: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.div>
        <span>Vuốt hoặc cuộn để tiếp tục</span>
      </motion.div>
    </motion.section>
  )
}
