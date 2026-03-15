import { motion } from 'framer-motion'
import { slideVariants, fadeUp, staggerContainer, staggerItem, scaleIn } from '../../animations'

const wars = [
  {
    tag: 'BIÊN GIỚI TÂY NAM (1978-1979)',
    title: 'Giải phóng Campuchia',
    desc: 'Việt Nam buộc phải phản công xóa bỏ chế độ diệt chủng Khmer Đỏ, bảo vệ nhân dân vùng biên và giúp phục hồi đất nước Chùa Tháp.',
    img: '/southwest_war.png',
    accent: '#d4a843'
  },
  {
    tag: 'BIÊN GIỚI PHÍA BẮC (1979)',
    title: 'Bảo vệ biên cương',
    desc: 'Cuộc chiến đấu tự vệ trước sự tấn công của quân đội Trung Quốc trên toàn tuyến biên giới phía Bắc từ Lai Châu đến Quảng Ninh.',
    img: '/northern_war.png',
    accent: '#95a5a6'
  }
]

export default function BienGioiSlide({ direction }) {
  return (
    <motion.section
      className="slide biengioi-slide highlight-slide"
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
          Bảo vệ chủ quyền biên giới
        </motion.h2>

        <motion.div className="war-split-layout" variants={staggerContainer} initial="hidden" animate="visible">
          {wars.map((war, idx) => (
            <motion.div key={idx} className="war-col-card glass-card" variants={staggerItem}>
              <div className="glass-border" />

              <div className="war-image-frame">
                <img src={war.img} alt={war.title} />
                <div className="image-overlay" style={{ background: `linear-gradient(to top, ${idx === 0 ? 'rgba(212,168,67,0.4)' : 'rgba(149,165,166,0.4)'} 0%, transparent 60%)` }} />
              </div>

              <div className="war-col-content">
                <span className="war-tag" style={{ color: war.accent }}>{war.tag}</span>
                <h3>{war.title}</h3>
                <p>{war.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="war-consequences glass-card" variants={scaleIn} initial="hidden" animate="visible" custom={1.5}>
          <div className="glass-border" />
          <div className="consequence-content">
            <div className="consequence-title">
              <h3>Hệ quả kinh tế</h3>
            </div>
            <p>
              Hai cuộc chiến kéo dài gây tổn thất lớn về người và của, buộc Việt Nam phải duy trì quân đội quy mô lớn, làm trầm trọng thêm <strong>tình trạng khủng hoảng</strong> và sự cô lập của nền kinh tế.
            </p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
