import { motion } from 'framer-motion'
import { slideVariants, fadeUp } from '../../animations'

export default function DoiMoiSlide({ direction }) {
  return (
    <motion.section
      className="slide doimoi-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <motion.div
        className="doimoi-bg-wrapper"
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1.05, opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.img
          src="/doi_moi.png"
          alt="Đổi Mới 1986"
          className="doimoi-bg-img"
          animate={{ scale: [1.05, 1.1, 1.05] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
      <div className="doimoi-overlay" />

      <div className="slide-inner doimoi-content">
        <motion.div className="section-label light" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          KHỞI ĐẦU MỚI
        </motion.div>

        <motion.h2
          className="doimoi-title"
          initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Đại hội VI (1986)
        </motion.h2>

        <motion.h3
          className="doimoi-subtitle"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          Đổi Mới toàn diện
        </motion.h3>

        <motion.p className="doimoi-text" variants={fadeUp} initial="hidden" animate="visible" custom={2.5}>
          Chính sự nhận thức rõ ràng về những hạn chế này tại Đại hội VI (1986) đã trở thành <strong>tiền đề quan trọng</strong> để Đảng đưa ra quyết sách Đổi mới toàn diện, chuyển sang nền kinh tế hàng hóa nhiều thành phần vận hành theo cơ chế thị trường có sự quản lý của Nhà nước.
        </motion.p>

        <motion.div
          className="doimoi-arrow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <span className="arrow-from">Bao cấp</span>
          <motion.div
            className="arrow-line"
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ delay: 1.8, duration: 0.5 }}
          />
          <motion.span
            className="arrow-to"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2.2, duration: 0.4 }}
          >
            Đổi Mới
          </motion.span>
        </motion.div>

        <motion.div
          className="footer-credit"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 2.5 }}
        >
          Tài liệu tham khảo: Văn kiện Đại hội Đảng IV, V, VI • Lịch sử Đảng Cộng sản Việt Nam
        </motion.div>
      </div>
    </motion.section>
  )
}
