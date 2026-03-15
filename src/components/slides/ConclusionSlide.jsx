import { motion } from 'framer-motion'
import { slideVariants, fadeUp, scaleIn } from '../../animations'

export default function ConclusionSlide({ direction }) {
  return (
    <motion.section
      className="slide conclusion-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <div className="slide-inner">
        <motion.div className="section-label" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          NHẬN ĐỊNH TỔNG QUÁT
        </motion.div>
        <motion.h2 className="slide-title" variants={fadeUp} initial="hidden" animate="visible" custom={0.3}>
          Kết luận
        </motion.h2>

        <motion.div className="conclusion-card glass-card" variants={scaleIn} initial="hidden" animate="visible" custom={0.8}>
          <div className="glass-border" />
          <div className="conclusion-glow" />
          <p className="conclusion-lead">
            Việc tiến hành cơ chế bao cấp sau năm 1975 là một{' '}
            <motion.strong
              initial={{ color: 'rgba(232, 230, 227, 1)' }}
              animate={{ color: 'rgba(212, 168, 67, 1)' }}
              transition={{ delay: 1.2, duration: 0.8 }}
            >
              sự kết hợp giữa tính tất yếu lịch sử
            </motion.strong>{' '}
            và{' '}
            <motion.strong
              initial={{ color: 'rgba(232, 230, 227, 1)' }}
              animate={{ color: 'rgba(212, 168, 67, 1)' }}
              transition={{ delay: 1.8, duration: 0.8 }}
            >
              sự thiếu nhạy bén về tư duy lãnh đạo
            </motion.strong>.
          </p>

          <div className="conclusion-points">
            <motion.div
              className="conclusion-point green glass-card"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <div className="glass-border" />
              <span className="point-icon">✓</span>
              <p><strong>Tính tất yếu</strong> nằm ở nguồn gốc lịch sử và bối cảnh đặc biệt sau chiến tranh.</p>
            </motion.div>
            <motion.div
              className="conclusion-point red glass-card"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              <div className="glass-border" />
              <span className="point-icon">✗</span>
              <p><strong>Hạn chế và sai lầm</strong> nằm ở việc áp dụng mô hình cũ một cách giáo điều, cứng nhắc, vi phạm quy luật khách quan và không kịp thời đổi mới khi thực tiễn đã thay đổi.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
