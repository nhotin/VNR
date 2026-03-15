import { motion } from 'framer-motion'
import { slideVariants, fadeUp, slideInLeft, slideInRight, staggerContainer, staggerItem } from '../../animations'

export default function Period2Slide({ direction }) {
  return (
    <motion.section
      className="slide period-slide alt"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <div className="slide-inner">
        <motion.div className="section-label" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          PHẦN 1 • CHỦ TRƯƠNG KINH TẾ (tt)
        </motion.div>

        <motion.div className="period-years" variants={fadeUp} initial="hidden" animate="visible" custom={0.3}>
          <span className="year">1982</span>
          <motion.div className="year-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.7, duration: 0.6 }} />
          <span className="year">1986</span>
        </motion.div>

        <motion.h2 className="slide-title" variants={fadeUp} initial="hidden" animate="visible" custom={0.5}>
          Giai đoạn 1982–1986 <span className="title-accent">(Đại hội V & Các bước đột phá)</span>
        </motion.h2>

        <div className="content-split reverse">
          <motion.div className="content-cards" variants={staggerContainer} initial="hidden" animate="visible">
            <motion.div className="content-card glass-card" variants={staggerItem} whileHover={{ x: -6, borderColor: 'rgba(212,168,67,0.25)' }}>
              <div className="glass-border" />
              <h3>Điều chỉnh chiến lược</h3>
              <p>Đại hội V (3/1982) đã điều chỉnh, xác định nước ta đang ở <strong>"chặng đường đầu tiên" của thời kỳ quá độ</strong>. Đảng chủ trương coi nông nghiệp là mặt trận hàng đầu, kết hợp nông nghiệp, công nghiệp hàng tiêu dùng và công nghiệp nặng trong một cơ cấu công - nông nghiệp hợp lý.</p>
            </motion.div>
            <motion.div className="content-card glass-card" variants={staggerItem} whileHover={{ x: -6, borderColor: 'rgba(212,168,67,0.25)' }}>
              <div className="glass-border" />
              <h3>Chỉ thị 100-CT/TW (1981)</h3>
              <p>Bước đột phá đầu tiên: <strong>khoán sản phẩm trong nông nghiệp</strong>, tạo động lực cho người nông dân, mở ra hướng đi mới cho sản xuất nông nghiệp.</p>
            </motion.div>
            <motion.div className="content-card glass-card" variants={staggerItem} whileHover={{ x: -6, borderColor: 'rgba(212,168,67,0.25)' }}>
              <div className="glass-border" />
              <h3>Nghị quyết Hội nghị TW 8 khóa V (1985)</h3>
              <p>Chủ trương <strong>xóa bỏ cơ chế tập trung quan liêu, bao cấp</strong> để chuyển sang hạch toán kinh doanh — bước ngoặt tư duy quan trọng.</p>
            </motion.div>
          </motion.div>

          <motion.div className="content-image" variants={slideInRight} initial="hidden" animate="visible" custom={1}>
            <div className="image-frame glass-frame">
              <motion.img src="/nong_nghiep.png" alt="Hợp tác xã nông nghiệp Việt Nam thập niên 1980" whileHover={{ scale: 1.03 }} transition={{ duration: 0.4 }} />
              <div className="image-caption">Hợp tác xã nông nghiệp — Nông thôn Việt Nam thập niên 1980</div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}
