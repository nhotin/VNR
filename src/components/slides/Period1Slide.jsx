import { motion } from 'framer-motion'
import { slideVariants, fadeUp, slideInLeft, slideInRight, staggerContainer, staggerItem } from '../../animations'

export default function Period1Slide({ direction }) {
  return (
    <motion.section
      className="slide period-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <div className="slide-inner">
        <motion.div className="section-label" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          PHẦN 1 • CHỦ TRƯƠNG KINH TẾ
        </motion.div>

        <motion.div className="period-years" variants={fadeUp} initial="hidden" animate="visible" custom={0.3}>
          <span className="year">1975</span>
          <motion.div className="year-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.7, duration: 0.6 }} />
          <span className="year">1981</span>
        </motion.div>

        <motion.h2 className="slide-title" variants={fadeUp} initial="hidden" animate="visible" custom={0.5}>
          Giai đoạn 1975–1981 <span className="title-accent">(Đại hội IV)</span>
        </motion.h2>

        <div className="content-split">
          <motion.div className="content-image" variants={slideInLeft} initial="hidden" animate="visible" custom={1}>
            <div className="image-frame glass-frame">
              <motion.img src="/dai_hoi_iv.png" alt="Đại hội Đảng lần thứ IV, tháng 12/1976" whileHover={{ scale: 1.03 }} transition={{ duration: 0.4 }} />
              <div className="image-caption">Đại hội đại biểu toàn quốc lần thứ IV — 12/1976</div>
            </div>
          </motion.div>

          <motion.div className="content-cards" variants={staggerContainer} initial="hidden" animate="visible">
            <motion.div className="content-card glass-card" variants={staggerItem} whileHover={{ x: 6, borderColor: 'rgba(212,168,67,0.25)' }}>
              <div className="glass-border" />
              <h3>Nhiệm vụ hàng đầu</h3>
              <p>Sau chiến thắng năm 1975, Đảng xác định nhiệm vụ hàng đầu là <strong>thống nhất đất nước về mặt nhà nước</strong> và nhanh chóng đưa cả nước tiến lên chủ nghĩa xã hội.</p>
            </motion.div>
            <motion.div className="content-card glass-card" variants={staggerItem} whileHover={{ x: 6, borderColor: 'rgba(212,168,67,0.25)' }}>
              <div className="glass-border" />
              <h3>Đường lối Đại hội IV (12/1976)</h3>
              <p>Đề ra đường lối chung: <strong>đẩy mạnh công nghiệp hóa xã hội chủ nghĩa</strong>, ưu tiên phát triển công nghiệp nặng một cách hợp lý trên cơ sở phát triển nông nghiệp và công nghiệp nhẹ.</p>
            </motion.div>
            <motion.div className="content-card glass-card" variants={staggerItem} whileHover={{ x: 6, borderColor: 'rgba(212,168,67,0.25)' }}>
              <div className="glass-border" />
              <h3>Mục tiêu 20 năm</h3>
              <p>Biến nền sản xuất nhỏ thành <strong>nền sản xuất lớn xã hội chủ nghĩa</strong> trong khoảng 20 năm.</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
