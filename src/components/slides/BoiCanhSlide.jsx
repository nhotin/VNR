import { motion } from 'framer-motion'
import { slideVariants, fadeUp, scaleIn, staggerContainer, staggerItem } from '../../animations'

export default function BoiCanhSlide({ direction }) {
  return (
    <motion.section
      className="slide boicanh-slide"
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
    >
      <div className="slide-inner">
        <motion.div className="section-label" variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          PHẦN 1 • BỐI CẢNH VÀ THỐNG NHẤT ĐẤT NƯỚC
        </motion.div>

        <motion.h2 className="slide-title" variants={fadeUp} initial="hidden" animate="visible" custom={0.3}>
          Sau đại thắng mùa Xuân 1975
        </motion.h2>

        <motion.p className="slide-lead" variants={fadeUp} initial="hidden" animate="visible" custom={0.6}>
          Đất nước ta bước vào một kỷ nguyên mới: Tổ quốc hoàn toàn độc lập, thống nhất, cả nước quá độ đi lên chủ nghĩa xã hội. Tuy nhiên, bối cảnh lúc bấy giờ vô cùng ngổn ngang.
        </motion.p>

        <motion.div className="context-grid" variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div className="context-card glass-card" variants={staggerItem}>
            <div className="glass-border" />
            <div className="context-num">01</div>
            <h3>Trình độ kinh tế rất thấp</h3>
            <p>Điểm xuất phát về kinh tế - xã hội của Việt Nam ở trình độ rất thấp, hậu quả nặng nề của chiến tranh để lại trên toàn lãnh thổ.</p>
          </motion.div>
          <motion.div className="context-card glass-card" variants={staggerItem}>
            <div className="glass-border" />
            <div className="context-num">02</div>
            <h3>Hậu quả chiến tranh nặng nề</h3>
            <p>Cơ sở hạ tầng bị tàn phá nghiêm trọng sau nhiều thập kỷ chiến tranh liên miên, nền kinh tế kiệt quệ.</p>
          </motion.div>
          <motion.div className="context-card glass-card" variants={staggerItem}>
            <div className="glass-border" />
            <div className="context-num">03</div>
            <h3>Bao vây cấm vận</h3>
            <p>Sự bao vây cấm vận và phá hoại của các thế lực thù địch khiến Việt Nam bị cô lập về kinh tế trên trường quốc tế.</p>
          </motion.div>
        </motion.div>

        <motion.div className="highlight-box glass-card" variants={scaleIn} initial="hidden" animate="visible" custom={2}>
          <div className="glass-border" />
          <p>Nhiệm vụ đầu tiên, bức thiết nhất mà Đảng đặt ra lúc này là <strong>lãnh đạo thống nhất nước nhà về mặt nhà nước</strong>, bởi khi đó vẫn tồn tại hai chính quyền khác nhau ở hai miền Nam - Bắc.</p>
        </motion.div>
      </div>
    </motion.section>
  )
}
