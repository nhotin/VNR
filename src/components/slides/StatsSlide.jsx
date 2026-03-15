import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { slideVariants, fadeUp, scaleIn } from '../../animations'

function AnimatedCounter({ target, duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    const startTime = performance.now()
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      setCount(Math.round(eased * target))
      if (progress < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }, [inView, target, duration])

  return <span ref={ref}>{count.toLocaleString()}</span>
}

export default function StatsSlide({ direction }) {
  const stats = [
    { value: 700, unit: '%+', label: 'Lạm phát năm 1986', color: 'danger' },
    { value: 30, unit: 'năm', label: 'Chiến tranh liên miên', color: 'warning' },
    { value: 21, unit: 'năm', label: 'Duy trì bao cấp ở miền Bắc', color: 'info' },
    { value: 1986, unit: '', label: 'Đại hội VI — Khởi đầu Đổi Mới', color: 'gold' },
  ]

  return (
    <motion.section
      className="slide stats-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <div className="slide-inner">
        <motion.div className="section-label" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          PHẦN 2 • KẾT QUẢ THỰC HIỆN
        </motion.div>
        <motion.h2 className="slide-title" variants={fadeUp} initial="hidden" animate="visible" custom={0.3}>
          Thành tựu & Hạn chế
        </motion.h2>

        <div className="results-grid">
          <motion.div className="result-box success glass-card" variants={scaleIn} initial="hidden" animate="visible" custom={0.8}>
            <div className="glass-border" />
            <div className="result-header">
              <span className="result-dot green" />
              <span>THÀNH TỰU</span>
            </div>
            <ul>
              <li>Đã giúp khôi phục phần lớn các cơ sở kinh tế, văn hóa bị chiến tranh tàn phá</li>
              <li>Bước đầu xây dựng được một số cơ sở vật chất kỹ thuật quan trọng cho chủ nghĩa xã hội</li>
            </ul>
          </motion.div>
          <motion.div className="result-box failure glass-card" variants={scaleIn} initial="hidden" animate="visible" custom={1.2}>
            <div className="glass-border" />
            <div className="result-header">
              <span className="result-dot red" />
              <span>HẠN CHẾ</span>
            </div>
            <ul>
              <li>Triệt tiêu động lực của người lao động</li>
              <li>Hạch toán kinh tế chỉ là hình thức</li>
              <li>Nền kinh tế trì trệ, sản xuất tăng trưởng chậm</li>
              <li>Lạm phát tăng cao (hơn 700% vào năm 1986)</li>
              <li>Đời sống nhân dân cực kỳ khó khăn, thiếu thốn</li>
            </ul>
          </motion.div>
        </div>

        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className={`stat-card glass-card ${stat.color}`}
              custom={idx + 1}
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(0,0,0,0.4)' }}
            >
              <div className="glass-border" />
              <div className="stat-value"><AnimatedCounter target={stat.value} /></div>
              <div className="stat-unit">{stat.unit}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
