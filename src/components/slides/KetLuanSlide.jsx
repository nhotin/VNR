import { motion } from 'framer-motion'
import { useState, useRef } from 'react'
import { slideVariants, fadeUp, scaleIn } from '../../animations'

export default function KetLuanSlide({ direction }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)

  const toggleAudio = (e) => {
    e.stopPropagation()
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true)
      }).catch(err => console.log('Audio error:', err))
    }
  }

  return (
    <motion.section
      className="slide ketluan-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <motion.div
        className="hero-bg-wrapper"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1.05 }}
        transition={{ duration: 10, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
      >
        <img
          src="/doi_moi.png"
          alt="Đổi Mới 1986"
          className="hero-bg-img"
        />
      </motion.div>
      <div className="hero-overlay" />

      <div className="slide-inner" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div className="section-label light" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          KẾT LUẬN
        </motion.div>

        <motion.h2 className="slide-title" variants={fadeUp} initial="hidden" animate="visible" custom={0.3} style={{ fontSize: '2.6rem' }}>
          Từ bế tắc đến Đổi Mới
        </motion.h2>

        <motion.div className="conclusion-card glass-card" variants={scaleIn} initial="hidden" animate="visible" custom={0.8}>
          <div className="glass-border" />
          <div className="conclusion-glow" />
          <p className="conclusion-lead">
            Tuy là một sai lầm, nhưng chính <strong>sự bế tắc của cơ chế bao cấp</strong> đã tạo ra áp lực buộc quần chúng nhân dân phải sáng tạo (<strong>"khoán chui"</strong>, <strong>"xé rào"</strong>), và buộc Đảng ta phải thay đổi tư duy, tạo tiền đề dẫn tới <strong>công cuộc Đổi mới toàn diện vào năm 1986</strong>.
          </p>
        </motion.div>

        <motion.div className="doimoi-arrow" variants={fadeUp} initial="hidden" animate="visible" custom={1.5}>
          <span className="arrow-from">Bao cấp</span>
          <motion.div className="arrow-line" initial={{ width: 0 }} animate={{ width: 120 }} transition={{ delay: 2, duration: 1.2 }} />
          <span className="arrow-to">Đổi Mới 1986</span>
        </motion.div>

        {/* Podcast Player */}
        <audio
          ref={audioRef}
          src={encodeURI('/media/giaidoan1975.mp4')}
          preload="auto"
          onEnded={() => setIsPlaying(false)}
          onTimeUpdate={() => {
            if (audioRef.current) {
              const pct = (audioRef.current.currentTime / audioRef.current.duration) * 100
              const bar = document.getElementById('ketluan-progress')
              if (bar) bar.style.width = pct + '%'
              const timeEl = document.getElementById('ketluan-time')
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

        <motion.div className="hero-actions" variants={fadeUp} initial="hidden" animate="visible" custom={2}>
          <motion.button
            className="hero-pill"
            onClick={toggleAudio}
            type="button"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(212, 168, 67, 0.2)' }}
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
        </motion.div>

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
              <div className="seek-fill" id="ketluan-progress" />
            </div>
            <span className="podcast-time" id="ketluan-time">0:00 / 0:00</span>
          </motion.div>
        )}

        <motion.p className="footer-credit" variants={fadeUp} initial="hidden" animate="visible" custom={2.5}>
          Bài thuyết trình của nhóm chúng tôi đến đây là kết thúc.<br />Xin cảm ơn thầy và các bạn đã chú ý lắng nghe!
        </motion.p>
      </div>
    </motion.section>
  )
}
